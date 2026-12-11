/**
 * PrintDesk API — Cloudflare Worker
 * Stack: Workers (API) + D1 (data) + R2 (private files) + Cron (expiry cleanup).
 * Auth: PBKDF2 password hashing + HS256 JWT (WebCrypto, no dependencies).
 * Uploads: chunked parts via this Worker -> R2 multipart (resumable per-part).
 * Downloads: short-lived HMAC-signed links (5 minutes), files are never public.
 */

interface Env {
  DB: D1Database;
  FILES: R2Bucket;
  JWT_SECRET: string;
  APP_BASE_URL?: string;
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
}

const DAY = 24 * 60 * 60 * 1000;
const MAX_FILE = 200 * 1024 * 1024;
const ALLOWED = new Set(['pdf','doc','docx','xls','xlsx','ppt','pptx','odt','ods','odp','rtf','txt','csv','jpg','jpeg','png','webp','gif','bmp','tif','tiff','svg','zip']);
const uid = () => crypto.randomUUID().replace(/-/g, '');
const enc = new TextEncoder();
const dec = new TextDecoder();
const b64url = (buf: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(buf as ArrayBuffer))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function hmac(secret: string, data: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}
async function hashPassword(password: string, salt: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: 100000, hash: 'SHA-256' }, key, 256);
  return b64url(bits);
}
async function signJwt(secret: string, payload: Record<string, unknown>): Promise<string> {
  const header = b64url(enc.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
  const body = b64url(enc.encode(JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1000) + 7 * 24 * 3600 })));
  const sig = b64url(await hmac(secret, `${header}.${body}`));
  return `${header}.${body}.${sig}`;
}
async function verifyJwt(secret: string, token: string): Promise<Record<string, unknown> | null> {
  const [h, b, s] = token.split('.');
  if (!h || !b || !s) return null;
  const expected = b64url(await hmac(secret, `${h}.${b}`));
  if (expected !== s) return null;
  try {
    const payload = JSON.parse(dec.decode(unb64url(b)));
    if (typeof payload.exp === 'number' && payload.exp < Date.now() / 1000) return null;
    return payload;
  } catch { return null; }
}

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' } });
const fail = (msg: string, status = 400) => json({ error: msg }, status);

/* Simple per-isolate rate limiter (production: use a KV/Durable Object counter). */
const hits = new Map<string, number[]>();
function rateLimited(key: string, limit = 60, windowMs = 60000): boolean {
  const now = Date.now();
  const arr = (hits.get(key) || []).filter((t) => now - t < windowMs);
  arr.push(now); hits.set(key, arr);
  return arr.length > limit;
}

async function authShop(req: Request, env: Env): Promise<string | null> {
  const m = req.headers.get('authorization')?.match(/^Bearer (.+)$/);
  if (!m) return null;
  const payload = await verifyJwt(env.JWT_SECRET, m[1]);
  return payload && typeof payload.shopId === 'string' ? payload.shopId : null;
}

const sanitize = (name: string) => name.replace(/[\\/:*?"<>|]/g, '_').slice(0, 120);
const extOf = (name: string) => name.split('.').pop()?.toLowerCase() || '';
const initialsOf = (name: string) => {
  const p = name.trim().split(/\s+/).filter(Boolean);
  return p.length >= 2 ? (p[0][0] + p[p.length - 1][0]).toUpperCase() : (p[0]?.slice(0, 2) || 'PD').toUpperCase();
};
const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'shop';

async function nextCounter(env: Env, shopId: string, kind: 'customer' | 'order'): Promise<number> {
  await env.DB.prepare('INSERT INTO counters (shop_id, kind, value) VALUES (?, ?, 0) ON CONFLICT(shop_id, kind) DO NOTHING').bind(shopId, kind).run();
  await env.DB.prepare('UPDATE counters SET value = value + 1 WHERE shop_id = ? AND kind = ?').bind(shopId, kind).run();
  const row = await env.DB.prepare('SELECT value FROM counters WHERE shop_id = ? AND kind = ?').bind(shopId, kind).first<{ value: number }>();
  return row?.value ?? 0;
}

async function activity(env: Env, shopId: string, text: string) {
  await env.DB.prepare('INSERT INTO activity (id, shop_id, text, created_at) VALUES (?, ?, ?, ?)').bind(uid(), shopId, text, Date.now()).run();
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const path = url.pathname;
    if (req.method === 'OPTIONS') return new Response(null, { headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type,authorization', 'access-control-allow-methods': 'GET,POST,PATCH,PUT,OPTIONS' } });
    if (rateLimited(req.headers.get('cf-connecting-ip') || 'anon', 120)) return fail('Too many requests. Please slow down.', 429);

    /* ---------- auth ---------- */
    if (path === '/api/auth/register' && req.method === 'POST') {
      const b = await req.json().catch(() => ({})) as any;
      const email = String(b.email || '').toLowerCase().trim();
      if (!b.shopName || !b.owner || !email || String(b.password || '').length < 6) return fail('Shop name, owner, email and a 6+ character password are required.');
      const exists = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
      if (exists) return fail('An account with this email already exists.', 409);
      let id = slugify(String(b.shopName)); let n = 1; const base = id;
      while (await env.DB.prepare('SELECT id FROM shops WHERE id = ?').bind(id).first()) { n++; id = `${base}-${n}`; }
      const salt = uid();
      await env.DB.prepare('INSERT INTO shops (id, name, owner, email, phone, address, initials, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').bind(id, b.shopName, b.owner, email, b.phone || '', b.address || '', initialsOf(String(b.shopName)), Date.now()).run();
      await env.DB.prepare('INSERT INTO users (id, shop_id, name, email, pass_hash) VALUES (?, ?, ?, ?, ?)').bind(uid(), id, b.owner, email, salt + ':' + await hashPassword(String(b.password), salt)).run();
      await activity(env, id, 'Shop registered: ' + b.shopName);
      return json({ token: await signJwt(env.JWT_SECRET, { shopId: id }), shopId: id }, 201);
    }
    if (path === '/api/auth/login' && req.method === 'POST') {
      const b = await req.json().catch(() => ({})) as any;
      const user = await env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(String(b.email || '').toLowerCase()).first<any>();
      if (!user) return fail('No account found for this email.', 401);
      const [salt, hash] = String(user.pass_hash).split(':');
      if (await hashPassword(String(b.password || ''), salt) !== hash) return fail('Incorrect password.', 401);
      return json({ token: await signJwt(env.JWT_SECRET, { shopId: user.shop_id }), shopId: user.shop_id });
    }

    /* ---------- customer identification (no registration) ---------- */
    if (path === '/api/customer/identify' && req.method === 'POST') {
      const b = await req.json().catch(() => ({})) as any;
      const shopId = String(b.shopId || '');
      const deviceId = String(b.deviceId || '');
      if (!shopId || !/^[0-9a-f-]{16,}$/i.test(deviceId)) return fail('Invalid shop or device identifier.');
      const shop = await env.DB.prepare('SELECT id FROM shops WHERE id = ?').bind(shopId).first();
      if (!shop) return fail('Shop not found.', 404);
      let customer = await env.DB.prepare('SELECT * FROM customers WHERE id = ? AND shop_id = ?').bind(deviceId, shopId).first<any>();
      if (!customer) {
        const seq = await nextCounter(env, shopId, 'customer');
        customer = { id: deviceId, number: String(seq).padStart(4, '0') };
        await env.DB.prepare('INSERT INTO customers (id, shop_id, number, first_seen, last_seen, orders) VALUES (?, ?, ?, ?, ?, 0)').bind(deviceId, shopId, customer.number, Date.now(), Date.now()).run();
      } else {
        await env.DB.prepare('UPDATE customers SET last_seen = ? WHERE id = ?').bind(Date.now(), deviceId).run();
      }
      return json({ customerNumber: customer.number });
    }

    /* ---------- chunked uploads (resumable per part) ---------- */
    if (path === '/api/uploads/initiate' && req.method === 'POST') {
      const b = await req.json().catch(() => ({})) as any;
      const shop = await env.DB.prepare('SELECT * FROM shops WHERE id = ?').bind(String(b.shopId || '')).first<any>();
      if (!shop) return fail('Shop not found.', 404);
      const files = Array.isArray(b.files) ? b.files : [];
      if (!files.length) return fail('No files provided.');
      for (const f of files) {
        if (!ALLOWED.has(extOf(String(f.name || '')))) return fail('Unsupported file type: ' + f.name);
        if (Number(f.size) > MAX_FILE) return fail('File larger than 200 MB: ' + f.name);
      }
      const uploadId = uid();
      const meta = { shopId: shop.id, deviceId: String(b.deviceId || ''), note: String(b.note || '').slice(0, 300), files };
      await env.FILES.put(`uploads/${uploadId}/meta.json`, JSON.stringify(meta), { httpMetadata: { contentType: 'application/json' } });
      return json({ uploadId }, 201);
    }
    const partMatch = path.match(/^\/api\/uploads\/([0-9a-f]+)\/parts\/(\d+)$/);
    if (partMatch && req.method === 'PUT') {
      const [, uploadId, part] = partMatch;
      if (!req.body) return fail('Missing part body.');
      await env.FILES.put(`uploads/${uploadId}/part-${part}`, req.body);
      return json({ ok: true });
    }
    const completeMatch = path.match(/^\/api\/uploads\/([0-9a-f]+)\/complete$/);
    if (completeMatch && req.method === 'POST') {
      const uploadId = completeMatch[1];
      const metaObj = await env.FILES.get(`uploads/${uploadId}/meta.json`);
      if (!metaObj) return fail('Upload session not found or expired.', 404);
      const meta = await metaObj.json<any>();
      const shop = await env.DB.prepare('SELECT * FROM shops WHERE id = ?').bind(meta.shopId).first<any>();
      const customer = await env.DB.prepare('SELECT * FROM customers WHERE id = ? AND shop_id = ?').bind(meta.deviceId, meta.shopId).first<any>();
      if (!shop || !customer) return fail('Invalid customer.', 400);
      const orderSeq = await nextCounter(env, meta.shopId, 'order');
      const orderNo = `${shop.initials}-${1000 + orderSeq}`;
      const orderId = uid();
      const now = Date.now();
      await env.DB.prepare('INSERT INTO orders (id, shop_id, order_no, customer_id, customer_number, status, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').bind(orderId, meta.shopId, orderNo, customer.id, customer.number, 'New', meta.note, now).run();
      const fileResults = [];
      for (let i = 0; i < meta.files.length; i++) {
        const f = meta.files[i];
        const fileId = uid();
        const key = `shops/${meta.shopId}/orders/${orderId}/${fileId}-${sanitize(String(f.name))}`;
        // Assemble parts into the final private object (true R2 multipart can replace this for very large files).
        const chunks: ArrayBuffer[] = [];
        for (let p = 1; p <= 64; p++) {
          const part = await env.FILES.get(`uploads/${uploadId}/part-${i * 100 + p}`);
          if (!part) { if (p === 1) return fail('Missing upload part for ' + f.name + '. Please retry.', 400); break; }
          chunks.push(await part.arrayBuffer());
        }
        const total = chunks.reduce((n, c) => n + c.byteLength, 0);
        const blob = new Blob(chunks.length === 1 ? chunks : [new Blob(chunks)]);
        await env.FILES.put(key, blob);
        await env.DB.prepare('INSERT INTO files (id, order_id, shop_id, name, size, type, r2_key, uploaded_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(fileId, orderId, meta.shopId, sanitize(String(f.name)), total, String(f.type || 'application/octet-stream'), key, now, now + DAY).run();
        fileResults.push({ id: fileId, name: f.name, expiresAt: now + DAY });
      }
      await env.DB.prepare('UPDATE customers SET orders = orders + 1, last_seen = ? WHERE id = ?').bind(now, customer.id).run();
      await activity(env, meta.shopId, `New order ${orderNo} from Customer ${customer.number} (${meta.files.length} file(s))`);
      // Tidy temporary parts.
      for (const f of meta.files) for (let p = 1; p <= 64; p++) await env.FILES.delete(`uploads/${uploadId}/part-${meta.files.indexOf(f) * 100 + p}`).catch(() => undefined);
      await env.FILES.delete(`uploads/${uploadId}/meta.json`).catch(() => undefined);
      return json({ orderNo, customerNumber: customer.number, files: fileResults }, 201);
    }

    /* ---------- shopkeeper (authenticated, shop-scoped) ---------- */
    const shopId = await authShop(req, env);
    if (!shopId) return fail('Unauthorized.', 401);

    if (path === '/api/shop' && req.method === 'GET') {
      return json(await env.DB.prepare('SELECT id, name, owner, email, phone, address, initials, plan FROM shops WHERE id = ?').bind(shopId).first());
    }
    if (path === '/api/shop' && req.method === 'PATCH') {
      const b = await req.json().catch(() => ({})) as any;
      await env.DB.prepare('UPDATE shops SET name = ?, owner = ?, phone = ?, address = ? WHERE id = ?').bind(String(b.name || ''), String(b.owner || ''), String(b.phone || ''), String(b.address || ''), shopId).run();
      return json({ ok: true });
    }
    if (path === '/api/orders' && req.method === 'GET') {
      const orders = await env.DB.prepare('SELECT * FROM orders WHERE shop_id = ? ORDER BY created_at DESC LIMIT 200').bind(shopId).all();
      const out = [];
      for (const o of orders.results as any[]) {
        const files = await env.DB.prepare('SELECT id, name, size, type, uploaded_at, expires_at, deleted FROM files WHERE order_id = ? ORDER BY uploaded_at').bind(o.id).all();
        out.push({ ...o, files: files.results });
      }
      return json(out);
    }
    const orderMatch = path.match(/^\/api\/orders\/([0-9a-f]+)(\/status)?$/);
    if (orderMatch && req.method === 'PATCH' && orderMatch[2]) {
      const b = await req.json().catch(() => ({})) as any;
      if (!['New', 'Processing', 'Ready', 'Completed'].includes(String(b.status))) return fail('Invalid status.');
      const r = await env.DB.prepare('UPDATE orders SET status = ? WHERE id = ? AND shop_id = ?').bind(b.status, orderMatch[1], shopId).run();
      if (!r.meta.changes) return fail('Order not found.', 404);
      return json({ ok: true });
    }
    if (path === '/api/customers' && req.method === 'GET') {
      const rows = await env.DB.prepare('SELECT number, first_seen, last_seen, orders FROM customers WHERE shop_id = ? ORDER BY CAST(number AS INTEGER)').bind(shopId).all();
      return json(rows.results);
    }
    if (path === '/api/analytics' && req.method === 'GET') {
      const orders = await env.DB.prepare('SELECT status, COUNT(*) AS n FROM orders WHERE shop_id = ? GROUP BY status').bind(shopId).all();
      const customers = await env.DB.prepare('SELECT COUNT(*) AS n FROM customers WHERE shop_id = ?').bind(shopId).first<{ n: number }>();
      const files = await env.DB.prepare('SELECT COUNT(*) AS total, SUM(deleted) AS deleted FROM files WHERE shop_id = ?').bind(shopId).first<any>();
      return json({ byStatus: orders.results, customers: customers?.n ?? 0, files: files?.total ?? 0, expired: files?.deleted ?? 0 });
    }
    const extendMatch = path.match(/^\/api\/files\/([0-9a-f]+)\/extend$/);
    if (extendMatch && req.method === 'POST') {
      const shop = await env.DB.prepare('SELECT name FROM shops WHERE id = ?').bind(shopId).first<any>();
      const r = await env.DB.prepare('UPDATE files SET expires_at = expires_at + ? WHERE id = ? AND shop_id = ? AND deleted = 0').bind(DAY, extendMatch[1], shopId).run();
      if (!r.meta.changes) return fail('File not found or already expired.', 404);
      await env.DB.prepare('INSERT INTO file_extensions (id, file_id, extended_at, by_who) VALUES (?, ?, ?, ?)').bind(uid(), extendMatch[1], Date.now(), shop?.name || shopId).run();
      return json({ ok: true });
    }
    const dlMatch = path.match(/^\/api\/files\/([0-9a-f]+)\/download-url$/);
    if (dlMatch && req.method === 'GET') {
      const file = await env.DB.prepare('SELECT * FROM files WHERE id = ? AND shop_id = ?').bind(dlMatch[1], shopId).first<any>();
      if (!file || file.deleted) return fail('File not found or expired.', 404);
      const exp = Math.floor(Date.now() / 1000) + 300; // 5 minutes
      const sig = b64url(await hmac(env.JWT_SECRET, `${file.id}.${exp}`));
      return json({ url: `/api/files/${file.id}/download?exp=${exp}&sig=${sig}`, expiresInSeconds: 300 });
    }
    const dlFile = path.match(/^\/api\/files\/([0-9a-f]+)\/download$/);
    if (dlFile && req.method === 'GET') {
      const exp = Number(url.searchParams.get('exp') || 0);
      const sig = url.searchParams.get('sig') || '';
      if (exp < Math.floor(Date.now() / 1000)) return fail('Download link expired. Generate a new one from the dashboard.', 403);
      const expected = b64url(await hmac(env.JWT_SECRET, `${dlFile[1]}.${exp}`));
      if (expected !== sig) return fail('Invalid download link.', 403);
      const file = await env.DB.prepare('SELECT * FROM files WHERE id = ?').bind(dlFile[1]).first<any>();
      if (!file || file.deleted || file.shop_id !== shopId) return fail('File not found or expired.', 404);
      const obj = await env.FILES.get(file.r2_key);
      if (!obj) return fail('File data missing.', 404);
      return new Response(obj.body, { headers: { 'content-type': file.type || 'application/octet-stream', 'content-disposition': `attachment; filename="${encodeURIComponent(file.name)}"` } });
    }

    return fail('Not found.', 404);
  },

  /* Cron: delete expired files from R2, keep order history. */
  async scheduled(_event: ScheduledEvent, env: Env): Promise<void> {
    const now = Date.now();
    const expired = await env.DB.prepare('SELECT id, r2_key, shop_id FROM files WHERE deleted = 0 AND expires_at <= ? LIMIT 500').bind(now).all<any>();
    for (const f of expired.results) {
      await env.FILES.delete(f.r2_key).catch(() => undefined);
      await env.DB.prepare('UPDATE files SET deleted = 1 WHERE id = ?').bind(f.id).run();
    }
    if (expired.results.length) console.log(`PrintDesk cleanup: deleted ${expired.results.length} expired file(s)`);
  },
};
