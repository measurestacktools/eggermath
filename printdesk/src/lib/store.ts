import type { DB, Shop, User, Order, FileMeta, Customer } from './types';

const DB_KEY = 'printdesk_db_v1';
const SESSION_KEY = 'printdesk_session_v1';
const DAY = 24 * 60 * 60 * 1000;
export const MAX_FILE_BYTES = 200 * 1024 * 1024;
export const ALLOWED_EXT = ['pdf','doc','docx','xls','xlsx','ppt','pptx','odt','ods','odp','rtf','txt','csv','jpg','jpeg','png','webp','gif','bmp','tif','tiff','svg','zip'];
export const DAY_MS = DAY;

export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));

export async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function emptyDB(): DB { return { shops: [], users: [], customers: [], orders: [], activity: [], seq: {} }; }

export function loadDB(): DB {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) return emptyDB();
    const parsed = JSON.parse(raw) as DB;
    return { ...emptyDB(), ...parsed, seq: parsed.seq || {} };
  } catch { return emptyDB(); }
}
export function saveDB(db: DB) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
  try { new BroadcastChannel('printdesk').postMessage({ type: 'db-updated' }); } catch { /* older browser */ }
}
export function getSession(): string | null { return localStorage.getItem(SESSION_KEY); }
export function setSession(shopId: string | null) {
  if (shopId) localStorage.setItem(SESSION_KEY, shopId); else localStorage.removeItem(SESSION_KEY);
}

/* ---------- IndexedDB blob store (production equivalent: private R2 buckets) ---------- */
function openIDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('printdesk-files', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('files');
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function idb<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openIDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('files', mode);
    const req = run(tx.objectStore('files'));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
export const putBlob = (id: string, blob: Blob) => idb('readwrite', (s) => s.put(blob, id));
export const getBlob = (id: string) => idb<Blob | undefined>('readonly', (s) => s.get(id) as IDBRequest<Blob | undefined>);
export const deleteBlob = (id: string) => idb('readwrite', (s) => s.delete(id));

/* ---------- helpers ---------- */
export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'PD';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
export function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'shop';
}
export function extOf(name: string): string { return name.split('.').pop()?.toLowerCase() || ''; }
export function isAllowedFile(file: File): boolean {
  return ALLOWED_EXT.includes(extOf(file.name));
}
export function fmtSize(n: number): string {
  if (n < 1024) return n + ' B';
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
  return (n / 1024 / 1024).toFixed(1) + ' MB';
}
export function fmtDate(ts: number): string {
  return new Date(ts).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
}
export function timeLeft(expiresAt: number, now = Date.now()): string {
  const ms = expiresAt - now;
  if (ms <= 0) return 'Expired';
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
  if (h >= 24) return Math.floor(h / 24) + 'd ' + (h % 24) + 'h left';
  return h + 'h ' + m + 'm left';
}
export function sanitizeName(name: string): string {
  return name.replace(/[\\/:*?"<>|]/g, '_').slice(0, 120);
}

/* ---------- auth / shops ---------- */
export async function registerShop(input: { shopName: string; owner: string; email: string; password: string; phone: string; address: string }): Promise<Shop> {
  const db = loadDB();
  const email = input.email.trim().toLowerCase();
  if (db.users.some((u) => u.email === email)) throw new Error('An account with this email already exists. Please log in.');
  let id = slugify(input.shopName);
  let n = 1; const base = id;
  while (db.shops.some((s) => s.id === id)) { n++; id = base + '-' + n; }
  const shop: Shop = {
    id, name: input.shopName.trim(), owner: input.owner.trim(), email, phone: input.phone.trim(),
    address: input.address.trim(), area: '', initials: initialsOf(input.shopName),
    plan: 'Free', createdAt: Date.now(),
  };
  const user: User = { id: uid(), shopId: id, name: input.owner.trim(), email, passHash: await sha256(input.password) };
  db.shops.push(shop); db.users.push(user);
  db.seq[id + ':customer'] = 0; db.seq[id + ':order'] = 1000;
  db.activity.unshift({ id: uid(), shopId: id, text: 'Shop registered: ' + shop.name, at: Date.now() });
  saveDB(db); setSession(id);
  return shop;
}

export async function loginShop(email: string, password: string): Promise<Shop> {
  const db = loadDB();
  const user = db.users.find((u) => u.email === email.trim().toLowerCase());
  if (!user) throw new Error('No account found for this email.');
  if (user.passHash !== await sha256(password)) throw new Error('Incorrect password.');
  const shop = db.shops.find((s) => s.id === user.shopId);
  if (!shop) throw new Error('Shop not found.');
  setSession(shop.id);
  return shop;
}

export function getShop(db: DB, shopId: string): Shop | undefined { return db.shops.find((s) => s.id === shopId); }

/* ---------- customers (no registration, device identifier only) ---------- */
export function deviceIdFor(shopId: string): string {
  const key = 'pd_device_' + shopId;
  let id = localStorage.getItem(key);
  if (!id) { id = uid(); localStorage.setItem(key, id); }
  return id;
}

export function getOrCreateCustomer(db: DB, shopId: string): Customer {
  const deviceId = deviceIdFor(shopId);
  let customer = db.customers.find((c) => c.shopId === shopId && c.id === deviceId);
  if (!customer) {
    const key = shopId + ':customer';
    db.seq[key] = (db.seq[key] || 0) + 1;
    customer = { id: deviceId, shopId, number: String(db.seq[key]).padStart(4, '0'), firstSeen: Date.now(), lastSeen: Date.now(), orders: 0 };
    db.customers.push(customer);
  }
  customer.lastSeen = Date.now();
  return customer;
}

/* ---------- orders & files ---------- */
export function nextOrderNo(db: DB, shop: Shop): string {
  const key = shop.id + ':order';
  db.seq[key] = (db.seq[key] || 1000) + 1;
  return shop.initials + '-' + db.seq[key];
}

export function makeFileMeta(file: File): FileMeta {
  const now = Date.now();
  return {
    id: uid(), name: sanitizeName(file.name), size: file.size, type: file.type || 'application/octet-stream',
    uploadedAt: now, expiresAt: now + DAY, deleted: false, extensions: [],
  };
}

export function cleanupExpired(db: DB, shopId: string): string[] {
  const now = Date.now();
  const deletedIds: string[] = [];
  for (const order of db.orders) {
    if (order.shopId !== shopId) continue;
    for (const f of order.files) {
      if (!f.deleted && f.expiresAt <= now) { f.deleted = true; deletedIds.push(f.id); }
    }
  }
  return deletedIds;
}

export async function cleanupExpiredBlobs(db: DB, shopId: string) {
  const ids = cleanupExpired(db, shopId);
  for (const id of ids) { try { await deleteBlob(id); } catch { /* ignore */ } }
  if (ids.length) saveDB(db);
  return ids.length;
}

export function extendFile(order: Order, fileId: string, by: string) {
  const f = order.files.find((x) => x.id === fileId);
  if (!f || f.deleted) return;
  f.expiresAt += DAY;
  f.extensions.push({ at: Date.now(), by });
}

/* ---------- demo seed (sample data so the dashboard is explorable instantly) ---------- */
export async function seedDemo(): Promise<Shop> {
  const existing = loadDB();
  let shop = existing.shops.find((s) => s.id === 'demo-print-point');
  if (!shop) {
    shop = {
      id: 'demo-print-point', name: 'Demo Print Point', owner: 'Amit Sharma', email: 'demo@printdesk.local',
      phone: '9876543210', address: 'Shop 12, Main Market, Connaught Place, New Delhi', area: 'Connaught Place',
      initials: 'DP', plan: 'Pro', createdAt: Date.now() - 30 * DAY,
    };
    const spans: Array<[string, number, number, Order['status']]> = [
      ['0001', 2, 3, 'New'], ['0002', 5, 2, 'Processing'], ['0001', 26, 4, 'Ready'],
      ['0003', 30, 1, 'Completed'], ['0004', 50, 2, 'Completed'], ['0002', 74, 5, 'Completed'],
    ];
    const names = [['Thesis-Print.pdf','resume-final.docx','photo-passport.jpg'],['assignment.pdf','notes.pdf'],['brochure-a5.pdf','menu-card.pdf','poster.pdf','flex-banner.pdf'],['admit-card.pdf'],['project-report.pdf','appendix.pdf'],['wedding-invitation.pdf','envelope-print.pdf','thanks-card.pdf','sticker-sheet.pdf','photo-1.jpg']];
    const db = existing;
    db.shops.push(shop);
    db.users.push({ id: uid(), shopId: shop.id, name: shop.owner, email: shop.email, passHash: await sha256('demo1234') });
    db.seq[shop.id + ':customer'] = 4; db.seq[shop.id + ':order'] = 1006;
    ['0001','0002','0003','0004'].forEach((num, i) => {
      db.customers.push({ id: 'demo-customer-' + num, shopId: shop!.id, number: num, firstSeen: Date.now() - (60 - i * 9) * 3600000, lastSeen: Date.now() - i * 3600000, orders: num === '0001' ? 2 : 1 });
    });
    spans.forEach(([custNo, hoursAgo, fileCount, status], idx) => {
      const createdAt = Date.now() - hoursAgo * 3600000;
      const files: FileMeta[] = names[idx].slice(0, fileCount).map((name) => ({
        id: uid(), name, size: 120000 + Math.floor(Math.random() * 2400000), type: name.endsWith('.jpg') ? 'image/jpeg' : name.endsWith('.docx') ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'application/pdf',
        uploadedAt: createdAt, expiresAt: createdAt + DAY, deleted: false, extensions: [],
      }));
      const order: Order = {
        id: uid(), shopId: shop!.id, orderNo: 'DP-' + (1001 + idx), customerId: 'demo-customer-' + custNo,
        customerNumber: custNo, status, note: idx === 0 ? 'Urgent — thesis binding copy' : '',
        createdAt, files,
      };
      db.orders.push(order);
      files.forEach((f, fi) => {
        const content = `Demo file for order ${order.orderNo}\nCustomer ${custNo}\nFile: ${f.name}\n\nThis is sample content generated for the PrintDesk demo.\n`;
        putBlob(f.id, new Blob([content], { type: f.type })).catch(() => undefined);
        void fi;
      });
    });
    db.activity = [
      { id: uid(), shopId: shop.id, text: 'New order DP-1001 from Customer 0001 (3 files)', at: Date.now() - 2 * 3600000 },
      { id: uid(), shopId: shop.id, text: 'Order DP-1003 marked Ready', at: Date.now() - 26 * 3600000 },
      { id: uid(), shopId: shop.id, text: 'File thesis-final.pdf extended by 24h', at: Date.now() - 28 * 3600000 },
      { id: uid(), shopId: shop.id, text: 'New customer 0004 joined the shop', at: Date.now() - 50 * 3600000 },
    ];
    saveDB(db);
  }
  setSession(shop.id);
  return shop;
}
