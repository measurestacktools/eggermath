import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import JSZip from 'jszip';
import type { DB, Order, Shop, FileMeta } from './lib/types';
import {
  loadDB, saveDB, registerShop, loginShop, getShop, getSession, setSession,
  getOrCreateCustomer, nextOrderNo, makeFileMeta, cleanupExpired, extendFile,
  putBlob, getBlob, deleteBlob, fmtSize, fmtDate, timeLeft, isAllowedFile,
  MAX_FILE_BYTES, seedDemo, uid, DAY_MS,
} from './lib/store';

type Section = 'overview' | 'incoming' | 'orders' | 'customers' | 'qr' | 'analytics' | 'settings' | 'subscription';
const NAV: Array<{ id: Section; label: string; ico: string }> = [
  { id: 'overview', label: 'Overview', ico: '🏠' },
  { id: 'incoming', label: 'Incoming Files', ico: '📥' },
  { id: 'orders', label: 'All Orders', ico: '🧾' },
  { id: 'customers', label: 'Customers', ico: '👥' },
  { id: 'qr', label: 'Shop QR Code', ico: '▦' },
  { id: 'analytics', label: 'Analytics', ico: '📊' },
  { id: 'settings', label: 'Settings', ico: '⚙️' },
  { id: 'subscription', label: 'Subscription', ico: '💎' },
];

function useDB(shopId?: string) {
  const [db, setDb] = useState<DB>(() => loadDB());
  const reload = useCallback(() => setDb(loadDB()), []);
  useEffect(() => {
    let bc: BroadcastChannel | undefined;
    try { bc = new BroadcastChannel('printdesk'); bc.onmessage = reload; } catch { /* noop */ }
    const onStorage = (e: StorageEvent) => { if (e.key === 'printdesk_db_v1') reload(); };
    window.addEventListener('storage', onStorage);
    return () => { bc?.close(); window.removeEventListener('storage', onStorage); };
  }, [reload]);
  useEffect(() => {
    if (!shopId) return;
    const t = setInterval(() => {
      setDb((prev) => {
        const next = structuredClone(prev);
        const removed = cleanupExpired(next, shopId);
        if (removed.length) {
          saveDB(next);
          removed.forEach((id) => deleteBlob(id).catch(() => undefined));
          next.activity.unshift({ id: uid(), shopId, text: removed.length + ' expired file(s) deleted automatically', at: Date.now() });
          saveDB(next);
          return next;
        }
        return prev;
      });
    }, 30000);
    return () => clearInterval(t);
  }, [shopId]);
  return { db, setDb, reload };
}

function toastLater(setter: (m: string | null) => void, msg: string) {
  setter(msg);
  window.setTimeout(() => setter(null), 3400);
}

/* ============================== AUTH ============================== */
function AuthView({ mode, onDone }: { mode: 'login' | 'register'; onDone: () => void }) {
  const [form, setForm] = useState({ shopName: '', owner: '', email: '', password: '', phone: '', address: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      if (mode === 'register') {
        if (form.password.length < 6) throw new Error('Password must be at least 6 characters.');
        await registerShop(form);
      } else {
        await loginShop(form.email, form.password);
      }
      onDone();
    } catch (err) { setError(err instanceof Error ? err.message : 'Something went wrong.'); }
    finally { setBusy(false); }
  }
  async function demo() {
    setBusy(true); setError('');
    try { await seedDemo(); onDone(); } catch { setError('Could not start demo mode.'); } finally { setBusy(false); }
  }

  return (
    <div className="center-wrap">
      <form className="auth-card" onSubmit={submit}>
        <div className="auth-logo"><span className="brand-mark">P</span><div><span className="brand-name">PrintDesk</span><span className="brand-tag">For printing &amp; Xerox shops</span></div></div>
        <h1>{mode === 'login' ? 'Welcome back' : 'Register your shop'}</h1>
        <p className="sub">{mode === 'login' ? 'Log in to your shopkeeper dashboard.' : 'Create your shop account in under a minute. No documents needed to start.'}</p>
        {error && <div className="error-box" role="alert">{error}</div>}
        {mode === 'register' && <>
          <label className="field">Shop name<input required value={form.shopName} onChange={set('shopName')} placeholder="e.g. Sharma Xerox Centre" /></label>
          <label className="field">Your name<input required value={form.owner} onChange={set('owner')} placeholder="Shopkeeper name" /></label>
        </>}
        <label className="field">Email<input required type="email" value={form.email} onChange={set('email')} placeholder="you@yourshop.com" autoComplete="email" /></label>
        <label className="field">Password<input required type="password" value={form.password} onChange={set('password')} placeholder="Minimum 6 characters" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>
        {mode === 'register' && <>
          <label className="field">Phone (WhatsApp)<input required type="tel" value={form.phone} onChange={set('phone')} placeholder="98XXXXXXXX" /></label>
          <label className="field">Shop address<textarea required rows={2} value={form.address} onChange={set('address')} placeholder="Shop no., street, area, city" /></label>
        </>}
        <button className="btn block" disabled={busy}>{busy && <span className="spinner" />}{mode === 'login' ? 'Log in' : 'Create shop account'}</button>
        <button type="button" className="btn ghost block" style={{ marginTop: 10 }} onClick={demo} disabled={busy}>▶ Try instantly with demo data</button>
        <p style={{ textAlign: 'center', marginTop: 16, fontSize: 14, color: 'var(--muted)' }}>
          {mode === 'login' ? <>New shop? <a href="#/register">Register free →</a></> : <>Already registered? <a href="#/login">Log in →</a></>}
        </p>
        <p style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'center' }}>Demo login: demo@printdesk.local / demo1234</p>
      </form>
    </div>
  );
}

/* ============================== CAMERA ============================== */
function CameraScan({ onCapture, onClose }: { onCapture: (f: File) => void; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState('');
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    let cancelled = false;
    navigator.mediaDevices?.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
      .then((stream) => {
        if (cancelled) { stream.getTracks().forEach((t) => t.stop()); return; }
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
      })
      .catch(() => setError('Camera is not available or permission was denied. Use the photo button below instead.'));
    return () => { cancelled = true; streamRef.current?.getTracks().forEach((t) => t.stop()); };
  }, []);

  function snap() {
    const v = videoRef.current; if (!v || !v.videoWidth) return;
    const canvas = document.createElement('canvas');
    canvas.width = v.videoWidth; canvas.height = v.videoHeight;
    canvas.getContext('2d')?.drawImage(v, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) onCapture(new File([blob], 'scan-' + new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-') + '.jpg', { type: 'image/jpeg' }));
    }, 'image/jpeg', 0.92);
  }

  return (
    <div className="card" style={{ marginTop: 14 }}>
      <h3>📷 Scan a document with your camera</h3>
      {error && <div className="error-box">{error}</div>}
      <div className="camera-box"><video ref={videoRef} autoPlay playsInline muted /></div>
      <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
        <button className="btn" onClick={snap} disabled={!!error}>Capture photo</button>
        <label className="btn ghost" style={{ cursor: 'pointer' }}>Use phone gallery<input type="file" accept="image/*" capture="environment" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) onCapture(f); }} /></label>
        <button className="btn ghost" onClick={onClose}>Close camera</button>
      </div>
      <p style={{ color: 'var(--muted)', fontSize: 13 }}>Tip: place the page on a flat, well-lit surface and keep the camera steady.</p>
    </div>
  );
}

/* ============================== CUSTOMER UPLOAD ============================== */
interface QueueItem { file: File; progress: number; status: 'waiting' | 'uploading' | 'done' | 'error' | 'cancelled'; }

function CustomerUpload({ shopId }: { shopId: string }) {
  const { db, setDb } = useDB(shopId);
  const shop = getShop(db, shopId);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [doneOrder, setDoneOrder] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const cancelRef = useRef(false);
  const [customer, setCustomer] = useState(() => {
    const d = loadDB();
    return d.customers.find((c) => c.shopId === shopId) || null;
  });

  useEffect(() => {
    if (!shop) return;
    setDb((prev) => {
      const next = structuredClone(prev);
      const c = getOrCreateCustomer(next, shopId);
      saveDB(next);
      setCustomer({ ...c });
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shop?.id]);

  function addFiles(list: FileList | File[]) {
    setError(''); setDoneOrder(null);
    const valid: File[] = [];
    const problems: string[] = [];
    for (const f of Array.from(list)) {
      if (!isAllowedFile(f)) { problems.push(f.name + ' — file type not supported'); continue; }
      if (f.size > MAX_FILE_BYTES) { problems.push(f.name + ' — larger than 200 MB'); continue; }
      valid.push(f);
    }
    if (problems.length) setError(problems.join(' · '));
    if (valid.length) setQueue((q) => [...q, ...valid.map((file) => ({ file, progress: 0, status: 'waiting' as const }))]);
  }

  function removeAt(i: number) { setQueue((q) => q.filter((_, x) => x !== i)); }

  async function uploadAll() {
    if (!shop || !queue.length) return;
    cancelRef.current = false;
    setError('');
    const pending = queue.map((q, i) => ({ ...q, i })).filter((q) => q.status === 'waiting' || q.status === 'error');
    if (!pending.length) return;
    const metas: FileMeta[] = [];
    const blobs = new Map<string, Blob>();
    try {
      for (const item of pending) {
        if (cancelRef.current) throw new Error('cancelled');
        setQueue((q) => q.map((x, xi) => xi === item.i ? { ...x, status: 'uploading' } : x));
        // Chunked simulated transfer with real progress + cancellation.
        // Production: R2 multipart upload (see worker/src/index.ts).
        const chunks = 24;
        for (let p = 1; p <= chunks; p++) {
          if (cancelRef.current) throw new Error('cancelled');
          await new Promise((r) => setTimeout(r, 45));
          const pct = Math.round((p / chunks) * 100);
          setQueue((q) => q.map((x, xi) => xi === item.i ? { ...x, progress: pct } : x));
        }
        const meta = makeFileMeta(item.file);
        metas.push(meta);
        blobs.set(meta.id, item.file);
        setQueue((q) => q.map((x, xi) => xi === item.i ? { ...x, status: 'done', progress: 100 } : x));
      }
      // Only now — every file succeeded — create the order.
      setDb((prev) => {
        const next = structuredClone(prev);
        const c = getOrCreateCustomer(next, shopId);
        const customerNumber = c.number;
        c.orders += 1; c.lastSeen = Date.now();
        const orderNo = nextOrderNo(next, shop);
        const order: Order = {
          id: uid(), shopId, orderNo, customerId: c.id, customerNumber,
          status: 'New', note: note.trim(), createdAt: Date.now(), files: metas,
        };
        next.orders.unshift(order);
        next.activity.unshift({ id: uid(), shopId, text: `New order ${orderNo} from Customer ${customerNumber} (${metas.length} file${metas.length > 1 ? 's' : ''})`, at: Date.now() });
        saveDB(next);
        blobs.forEach((blob, id) => { void putBlob(id, blob); });
        setCustomer({ ...c });
        setDoneOrder(orderNo);
        return next;
      });
    } catch (e) {
      if (e instanceof Error && e.message === 'cancelled') {
        setQueue((q) => q.map((x) => x.status === 'uploading' ? { ...x, status: 'cancelled', progress: 0 } : x));
        setError('Upload cancelled. No order was created — your files were discarded.');
      } else {
        setError('Upload failed. Please try again — no order was created.');
      }
    }
  }

  const imageFiles = queue.filter((q) => q.file.type.startsWith('image/'));
  if (!shop) {
    return (
      <div className="customer-shell">
        <div className="empty"><span className="big">🔍</span><b>Shop not found</b><p>This QR code does not belong to a PrintDesk shop. Please ask the shop to share a fresh QR code.</p></div>
      </div>
    );
  }

  return (
    <div className="customer-shell">
      <div className="cust-hero">
        <div style={{ fontWeight: 800, fontSize: 13, letterSpacing: 1 }}>PRINTDESK</div>
        <h1>{shop.name}</h1>
        <p>{shop.address || shop.area} · Prints, photocopies &amp; documents</p>
        {customer && <div className="id-badge">Your customer number at this shop: {customer.number}</div>}
      </div>

      {doneOrder ? (
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 44 }}>✅</div>
          <h2>Order {doneOrder} received!</h2>
          <p style={{ color: 'var(--muted)' }}>The shop has your files. Show this order number at the counter.<br />Files stay available to the shop for 24 hours.</p>
          <button className="btn" onClick={() => { setQueue([]); setDoneOrder(null); }}>Send more files</button>
        </div>
      ) : (
        <>
          {error && <div className="error-box" role="alert">{error}</div>}
          <label
            className={'dropzone' + (dragOver ? ' over' : '')}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); addFiles(e.dataTransfer.files); }}
          >
            <span className="big">⬆️</span>
            Tap to choose files, or drag &amp; drop here
            <small>PDF, JPG, PNG, Word, Excel, PowerPoint · Max 200 MB per file</small>
            <input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.odt,.ods,.odp,.rtf,.txt,.csv,.jpg,.jpeg,.png,.webp,.gif,.bmp,.tif,.tiff,.svg,.zip,image/*" onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ''; }} />
          </label>

          <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
            <button className="btn ghost" onClick={() => setShowCamera((s) => !s)}>📷 Scan with camera</button>
            <label className="btn ghost" style={{ cursor: 'pointer' }}>Take a photo<input type="file" accept="image/*" capture="environment" hidden onChange={(e) => { if (e.target.files?.[0]) addFiles([e.target.files[0]]); }} /></label>
          </div>
          {showCamera && <CameraScan onCapture={(f) => { addFiles([f]); setShowCamera(false); }} onClose={() => setShowCamera(false)} />}

          {imageFiles.length > 0 && (
            <div className="card" style={{ marginTop: 14 }}>
              <h3>Preview</h3>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {imageFiles.map((q) => <img key={q.file.name + q.file.size} className="preview-img" src={URL.createObjectURL(q.file)} alt={q.file.name} />)}
              </div>
            </div>
          )}

          {queue.length > 0 && (
            <div className="card" style={{ marginTop: 14 }}>
              <h3>Files ({queue.length})</h3>
              {queue.map((q, i) => (
                <div key={i} className="queue-item">
                  <div className="file-ic">{q.file.type.startsWith('image/') ? '🖼️' : q.file.name.endsWith('.pdf') ? '📕' : '📄'}</div>
                  <div className="nm">
                    <b>{q.file.name}</b>
                    <span>{fmtSize(q.file.size)} · {q.status === 'done' ? 'Uploaded ✓' : q.status === 'uploading' ? q.progress + '%' : q.status}</span>
                    {(q.status === 'uploading' || q.status === 'waiting') && <div className="progress"><div style={{ width: q.progress + '%' }} /></div>}
                  </div>
                  {(q.status === 'waiting' || q.status === 'cancelled') && <button className="btn danger-ghost sm" onClick={() => removeAt(i)}>Remove</button>}
                </div>
              ))}
              <label className="field" style={{ marginTop: 14 }}>Note for the shop (optional)<input value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. 2 copies, colour, urgent" /></label>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="btn" onClick={uploadAll} disabled={!queue.some((q) => q.status === 'waiting' || q.status === 'error')}>Send files to shop</button>
                {queue.some((q) => q.status === 'uploading') && <button className="btn danger-ghost" onClick={() => { cancelRef.current = true; }}>Cancel upload</button>}
              </div>
            </div>
          )}

          <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 18 }}>
            No account or phone number needed. This browser remembers you as Customer {customer?.number || '…'} at this shop only.
            Changing phones or clearing browser storage may give you a new customer number. Your files stay with the shop for 24 hours after a successful upload.
          </p>
        </>
      )}
    </div>
  );
}

/* ============================== SHOPKEEPER ============================== */
function OrderDetail({ order, shop, onClose, onChange }: { order: Order; shop: Shop; onClose: () => void; onChange: (fn: (db: DB) => void, msg?: string) => void }) {
  const [toast, setToast] = useState<string | null>(null);
  const expiredCount = order.files.filter((f) => f.deleted).length;
  const activeCount = order.files.length - expiredCount;

  async function downloadFile(f: FileMeta) {
    const blob = await getBlob(f.id);
    if (!blob) { toastLater(setToast, 'This file has expired and was deleted.'); return; }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = f.name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  async function downloadAll() {
    const zip = new JSZip();
    let added = 0;
    for (const f of order.files) {
      if (f.deleted) continue;
      const blob = await getBlob(f.id);
      if (blob) { zip.file(f.name, blob); added++; }
    }
    if (!added) { toastLater(setToast, 'All files in this order have expired.'); return; }
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = order.orderNo + '.zip'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toastLater(setToast, 'Downloading ' + order.orderNo + '.zip (' + added + ' files)');
  }
  const statuses: Order['status'][] = ['New', 'Processing', 'Ready', 'Completed'];

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(28,18,54,.5)', zIndex: 80, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', overflowY: 'auto', padding: 16 }} onClick={onClose}>
      <div className="card" style={{ maxWidth: 720, width: '100%', marginTop: 30 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
          <div>
            <h2 style={{ marginBottom: 2 }}>Order {order.orderNo}</h2>
            <p style={{ color: 'var(--muted)', margin: 0, fontSize: 13.5 }}>Customer {order.customerNumber} · {fmtDate(order.createdAt)}</p>
          </div>
          <button className="btn ghost sm" onClick={onClose}>✕ Close</button>
        </div>

        <h3 style={{ marginTop: 18 }}>Order status</h3>
        <div className="chips">
          {statuses.map((s) => (
            <button key={s} className={'chip-filter' + (order.status === s ? ' active' : '')} onClick={() => onChange((db) => { const o = db.orders.find((x) => x.id === order.id); if (o) o.status = s; }, 'Status updated to ' + s)}>{s}</button>
          ))}
        </div>
        {order.note && <div className="ok-box">📝 Customer note: {order.note}</div>}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
          <h3 style={{ margin: 0 }}>Files ({order.files.length})</h3>
          {activeCount > 0 && <button className="btn sm" onClick={downloadAll}>⬇ Download all (.zip)</button>}
        </div>
        <p style={{ color: 'var(--muted)', fontSize: 13 }}>Files are never auto-downloaded. Use the buttons to save them when you are ready to print.</p>

        {order.files.map((f) => (
          <div key={f.id} className="file-row">
            <div className="file-ic">{f.type.startsWith('image/') ? '🖼️' : f.name.endsWith('.pdf') ? '📕' : '📄'}</div>
            <div className="meta">
              <b>{f.name}</b>
              <span>{fmtSize(f.size)} · uploaded {fmtDate(f.uploadedAt)}</span>
              {f.deleted
                ? <span className="pill expired" style={{ marginTop: 4 }}>Files expired</span>
                : <span style={{ display: 'block' }}>⏳ {timeLeft(f.expiresAt)}{f.extensions.length > 0 && ' · extended ' + f.extensions.length + '×'}</span>}
            </div>
            {!f.deleted && <>
              <button className="btn ghost sm" onClick={() => onChange((db) => { const o = db.orders.find((x) => x.id === order.id); if (o) extendFile(o, f.id, shop.name); }, 'Extended by 24 hours: ' + f.name)}>+24h</button>
              <button className="btn sm" onClick={() => downloadFile(f)}>Download</button>
            </>}
          </div>
        ))}
        {toast && <div className="toast">{toast}</div>}
      </div>
    </div>
  );
}

function Dashboard({ shopId }: { shopId: string }) {
  const { db, setDb } = useDB(shopId);
  const shop = getShop(db, shopId) as Shop;
  const [section, setSection] = useState<Section>('overview');
  const [toast, setToast] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [qrUrl, setQrUrl] = useState('');
  const [settingsForm, setSettingsForm] = useState({ name: '', owner: '', phone: '', address: '', email: '' });

  const myOrders = useMemo(() => db.orders.filter((o) => o.shopId === shopId).sort((a, b) => b.createdAt - a.createdAt), [db, shopId]);
  const myCustomers = useMemo(() => db.customers.filter((c) => c.shopId === shopId), [db, shopId]);
  const myActivity = useMemo(() => db.activity.filter((a) => a.shopId === shopId).slice(0, 8), [db, shopId]);
  const totalFiles = myOrders.reduce((n, o) => n + o.files.filter((f) => !f.deleted).length, 0);
  const newCount = myOrders.filter((o) => o.status === 'New').length;
  const selectedOrder = selectedOrderId ? myOrders.find((o) => o.id === selectedOrderId) ?? null : null;
  const uploadUrl = `${location.origin}${location.pathname}#/s/${shopId}`;

  useEffect(() => { QRCode.toDataURL(uploadUrl, { width: 640, margin: 2, color: { dark: '#7138C8', light: '#ffffff' } }).then(setQrUrl).catch(() => undefined); }, [uploadUrl]);
  useEffect(() => { if (shop) setSettingsForm({ name: shop.name, owner: shop.owner, phone: shop.phone, address: shop.address, email: shop.email }); /* eslint-disable-next-line */ }, [shopId]);

  function mutate(fn: (db: DB) => void, msg?: string) {
    setDb((prev) => { const next = structuredClone(prev); fn(next); saveDB(next); return next; });
    if (msg) toastLater(setToast, msg);
  }

  const filteredOrders = myOrders.filter((o) => {
    if (filter !== 'All' && o.status !== filter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return o.orderNo.toLowerCase().includes(q) || o.customerNumber.toLowerCase().includes(q) || o.files.some((f) => f.name.toLowerCase().includes(q));
  });

  const last7 = useMemo(() => {
    const days: Array<{ label: string; count: number }> = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i);
      const next = d.getTime() + DAY_MS;
      days.push({ label: d.toLocaleDateString('en-IN', { weekday: 'short' }), count: myOrders.filter((o) => o.createdAt >= d.getTime() && o.createdAt < next).length });
    }
    return days;
  }, [myOrders]);
  const maxBar = Math.max(1, ...last7.map((d) => d.count));

  function logout() { setSession(null); location.hash = '#/login'; location.reload(); }

  if (!shop) return <div className="center-wrap"><div className="auth-card">Shop not found. <button className="btn" onClick={logout}>Log in again</button></div></div>;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">P</span><span><span className="brand-name">PrintDesk</span><span className="brand-tag">{shop.name}</span></span></div>
        {NAV.map((n) => (
          <button key={n.id} className={'nav-item' + (section === n.id ? ' active' : '')} onClick={() => setSection(n.id)}>
            <span className="ico">{n.ico}</span>{n.label}
            {n.id === 'incoming' && newCount > 0 && <span className="nav-badge">{newCount}</span>}
          </button>
        ))}
        <div className="sidebar-foot">
          <div className="shop-mini"><b>{shop.name}</b><span>Shop ID: {shop.id} · {shop.plan} plan</span></div>
          <button className="nav-item" onClick={logout}><span className="ico">🚪</span>Log out</button>
        </div>
      </aside>

      <div className="topbar">
        <span className="brand-mark" style={{ width: 32, height: 32, fontSize: 13 }}>P</span>
        <b style={{ flex: 1 }}>{shop.name}</b>
        <button className="btn ghost sm" onClick={logout}>Log out</button>
      </div>
      <nav className="mobile-nav">
        {NAV.slice(0, 6).map((n) => (
          <button key={n.id} className={section === n.id ? 'active' : ''} onClick={() => setSection(n.id)}><span className="ico">{n.ico}</span>{n.label.split(' ')[0]}</button>
        ))}
        <button className={section === 'settings' ? 'active' : ''} onClick={() => setSection('settings')}><span className="ico">⚙️</span>Settings</button>
      </nav>

      <main className="main">
        {section === 'overview' && <>
          <h1>Overview</h1><p className="sub">Welcome back, {shop.owner.split(' ')[0]}. Here is what is happening at {shop.name}.</p>
          <div className="stat-grid">
            <div className="stat"><div className="lbl">🆕 New orders</div><div className="val">{newCount}</div><div className="hint">Waiting to be seen</div></div>
            <div className="stat"><div className="lbl">👥 Total customers</div><div className="val">{myCustomers.length}</div><div className="hint">Unique customer numbers issued</div></div>
            <div className="stat"><div className="lbl">📁 Files received</div><div className="hint" style={{ marginTop: 2 }}>Stored &amp; not yet expired</div><div className="val">{totalFiles}</div></div>
            <div className="stat"><div className="lbl">⏳ Pending orders</div><div className="val">{myOrders.filter((o) => o.status === 'Processing' || o.status === 'Ready').length}</div><div className="hint">Processing or ready for pickup</div></div>
          </div>
          <div className="two-col">
            <div className="card">
              <h3>Incoming orders</h3>
              {myOrders.length === 0 ? <div className="empty"><span className="big">📥</span><b>No orders yet</b><p>Share your shop QR code with customers to receive files here.</p><button className="btn" onClick={() => setSection('qr')}>Show my QR code</button></div>
              : myOrders.slice(0, 5).map((o) => (
                <button key={o.id} className="list-row" onClick={() => setSelectedOrderId(o.id)}>
                  <span className="avatar">{o.customerNumber}</span>
                  <span className="row-main"><b>Order {o.orderNo}</b><span>{o.files.length} file(s) · {fmtDate(o.createdAt)}</span></span>
                  <span className={'pill ' + o.status}>{o.status}</span>
                </button>
              ))}
              <button className="btn ghost sm" style={{ marginTop: 12 }} onClick={() => setSection('orders')}>View all orders</button>
            </div>
            <div className="card">
              <h3>Recent activity</h3>
              {myActivity.length === 0 ? <p style={{ color: 'var(--muted)' }}>No activity yet.</p> : myActivity.map((a) => (
                <div key={a.id} className="list-row" style={{ cursor: 'default' }}><span className="row-main"><b style={{ fontWeight: 600 }}>{a.text}</b><span>{fmtDate(a.at)}</span></span></div>
              ))}
            </div>
          </div>
        </>}

        {(section === 'incoming' || section === 'orders') && <>
          <h1>{section === 'incoming' ? 'Incoming Files' : 'All Orders'}</h1>
          <p className="sub">{section === 'incoming' ? 'Newest orders first. Tap an order to open files, download or change status.' : 'Every order your shop has received. Order history is kept even after files expire.'}</p>
          <div className="searchbox"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search order no., customer no. or filename…" aria-label="Search orders" /></div>
          <div className="chips">
            {['All', 'New', 'Processing', 'Ready', 'Completed'].map((s) => <button key={s} className={'chip-filter' + (filter === s ? ' active' : '')} onClick={() => setFilter(s)}>{s}</button>)}
          </div>
          <div className="card" style={{ padding: '6px 14px' }}>
            {filteredOrders.length === 0 ? <div className="empty" style={{ margin: '14px 0' }}><span className="big">🧾</span><b>No orders found</b><p>Try a different search or status filter.</p></div>
            : filteredOrders.map((o) => (
              <button key={o.id} className="list-row" onClick={() => setSelectedOrderId(o.id)}>
                <span className="avatar">{o.customerNumber}</span>
                <span className="row-main"><b>{o.orderNo} · Customer {o.customerNumber}</b><span>{o.files.map((f) => f.name).join(', ')} · {fmtDate(o.createdAt)}</span></span>
                <span className={'pill ' + o.status}>{o.status}</span>
              </button>
            ))}
          </div>
        </>}

        {section === 'customers' && <>
          <h1>Customers</h1><p className="sub">Customers are recognised automatically on their phone browser — no registration. Each customer number belongs to your shop only.</p>
          <div className="card" style={{ padding: '6px 14px', overflowX: 'auto' }}>
            <table className="tbl"><thead><tr><th>Customer no.</th><th>First seen</th><th>Last order</th><th>Orders</th></tr></thead>
              <tbody>{myCustomers.length === 0 ? <tr><td colSpan={4} style={{ color: 'var(--muted)' }}>No customers yet. Share your QR code to get your first customer.</td></tr>
              : myCustomers.map((c) => <tr key={c.id}><td><b>#{c.number}</b></td><td>{fmtDate(c.firstSeen)}</td><td>{fmtDate(c.lastSeen)}</td><td>{c.orders}</td></tr>)}</tbody>
            </table>
          </div>
        </>}

        {section === 'qr' && <>
          <h1>Shop QR Code</h1><p className="sub">Print this and stick it at your counter. Customers scan it to send files — no app, no sign-up.</p>
          <div className="card qr-box" style={{ maxWidth: 520, margin: '0 auto' }}>
            <h2>{shop.name}</h2>
            <p style={{ color: 'var(--muted)', marginTop: 0 }}>Scan to send print files</p>
            {qrUrl ? <img src={qrUrl} alt={'QR code for ' + shop.name} /> : <p>Generating QR…</p>}
            <div className="kv" style={{ textAlign: 'left' }}><span>Upload link</span><b style={{ maxWidth: '65%', overflow: 'hidden', textOverflow: 'ellipsis' }}>{uploadUrl}</b></div>
            <div className="kv" style={{ textAlign: 'left' }}><span>Shop ID</span><b>{shop.id}</b></div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 16, flexWrap: 'wrap' }}>
              <a className="btn" href={qrUrl} download={shop.id + '-qr.png'}>⬇ Download QR</a>
              <button className="btn ghost" onClick={() => { void navigator.clipboard?.writeText(uploadUrl); toastLater(setToast, 'Upload link copied'); }}>Copy link</button>
              <button className="btn ghost" onClick={() => window.print()}>Print this page</button>
            </div>
          </div>
        </>}

        {section === 'analytics' && <>
          <h1>Analytics</h1><p className="sub">Orders and files in the last 7 days, plus your overall activity.</p>
          <div className="card" style={{ marginBottom: 16 }}>
            <h3>Orders per day</h3>
            <div className="bars">{last7.map((d) => <div key={d.label} className="bar-col"><div className="bar" style={{ height: Math.max(4, (d.count / maxBar) * 120) }} title={String(d.count)} /><span>{d.label}</span><span>{d.count}</span></div>)}</div>
          </div>
          <div className="grid-2">
            <div className="card"><h3>Orders by status</h3>
              {(['New','Processing','Ready','Completed'] as Order['status'][]).map((s) => <div key={s} className="kv"><span>{s}</span><b>{myOrders.filter((o) => o.status === s).length}</b></div>)}
            </div>
            <div className="card"><h3>Totals</h3>
              <div className="kv"><span>Customers</span><b>{myCustomers.length}</b></div>
              <div className="kv"><span>Total orders</span><b>{myOrders.length}</b></div>
              <div className="kv"><span>Files received (history)</span><b>{myOrders.reduce((n, o) => n + o.files.length, 0)}</b></div>
              <div className="kv"><span>Files expired &amp; deleted</span><b>{myOrders.reduce((n, o) => n + o.files.filter((f) => f.deleted).length, 0)}</b></div>
              <div className="kv"><span>Extensions granted</span><b>{myOrders.reduce((n, o) => n + o.files.reduce((m, f) => m + f.extensions.length, 0), 0)}</b></div>
            </div>
          </div>
        </>}

        {section === 'settings' && <>
          <h1>Settings</h1><p className="sub">Your shop profile. Customers see the shop name and address on their upload page.</p>
          <form className="card" style={{ maxWidth: 620 }} onSubmit={(e) => { e.preventDefault(); mutate((db) => { const s = getShop(db, shopId); if (s) { s.name = settingsForm.name.trim() || s.name; s.owner = settingsForm.owner.trim() || s.owner; s.phone = settingsForm.phone.trim(); s.address = settingsForm.address.trim(); s.initials = s.name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase() || s.initials; } }, 'Settings saved'); }}>
            <label className="field">Shop name<input value={settingsForm.name} onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })} /></label>
            <label className="field">Owner name<input value={settingsForm.owner} onChange={(e) => setSettingsForm({ ...settingsForm, owner: e.target.value })} /></label>
            <label className="field">Email<input value={settingsForm.email} disabled /></label>
            <label className="field">Phone / WhatsApp<input value={settingsForm.phone} onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })} /></label>
            <label className="field">Shop address<textarea rows={3} value={settingsForm.address} onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })} /></label>
            <div className="kv"><span>Shop ID (QR slug)</span><b>{shop.id}</b></div>
            <div className="kv"><span>Upload link</span><b style={{ maxWidth: '60%', overflow: 'hidden', textOverflow: 'ellipsis' }}>{uploadUrl}</b></div>
            <button className="btn" style={{ marginTop: 14 }}>Save settings</button>
          </form>
          <div className="card" style={{ maxWidth: 620, marginTop: 16 }}>
            <h3>Files &amp; privacy</h3>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>Every uploaded file is kept for 24 hours from its successful upload, then automatically deleted. You can extend any file by another 24 hours from the order view. Order history (number, customer, timestamps) is kept after files are deleted.</p>
            <button className="btn danger-ghost" onClick={logout}>Log out of this device</button>
          </div>
        </>}

        {section === 'subscription' && <>
          <h1>Subscription</h1><p className="sub">Current plan: <b>{shop.plan}</b>. Upgrade for more shops, longer file retention and priority support. Payments via Razorpay in production (needs RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET).</p>
          <div className="plan-grid">
            {([
              { name: 'Free', price: '₹0', feats: ['1 shop', '24-hour file retention', 'Unlimited orders', 'Shop QR code'], current: shop.plan === 'Free' },
              { name: 'Pro', price: '₹499/mo', feats: ['1 shop', '48-hour file retention', '+24h extensions', 'Analytics', 'Priority support'], current: shop.plan === 'Pro' },
              { name: 'Business', price: '₹1,499/mo', feats: ['Up to 5 shops', '7-day file retention', 'All Pro features', 'Staff accounts'], current: shop.plan === 'Business' },
            ] as const).map((p) => (
              <div key={p.name} className={'card plan-card' + (p.name === 'Pro' ? ' popular' : '')}>
                {p.name === 'Pro' && <span className="pill" style={{ position: 'absolute', top: -12, right: 16, background: 'var(--primary)', color: '#fff' }}>POPULAR</span>}
                <h3>{p.name}</h3><div className="plan-price">{p.price}</div>
                <ul style={{ color: 'var(--muted)', paddingLeft: 18 }}>{p.feats.map((f) => <li key={f}>{f}</li>)}</ul>
                <button className="btn block" disabled={p.current} onClick={() => mutate((db) => { const s = getShop(db, shopId); if (s) s.plan = p.name; }, 'Plan changed to ' + p.name + ' (demo mode — connect Razorpay for live payments)')}>{p.current ? 'Current plan' : 'Choose ' + p.name}</button>
              </div>
            ))}
          </div>
        </>}
      </main>

      {selectedOrder && <OrderDetail order={selectedOrder} shop={shop} onClose={() => setSelectedOrderId(null)} onChange={(fn, msg) => { mutate(fn, msg); }} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

/* ============================== ROOT ============================== */
function route(): { kind: 'customer'; shopId: string } | { kind: 'auth'; mode: 'login' | 'register' } | { kind: 'dash' } {
  const h = location.hash || '#/';
  const cust = h.match(/^#\/s\/([^/]+)/);
  if (cust) return { kind: 'customer', shopId: decodeURIComponent(cust[1]) };
  if (h.startsWith('#/register')) return { kind: 'auth', mode: 'register' };
  if (h.startsWith('#/login')) return { kind: 'auth', mode: 'login' };
  return { kind: 'dash' };
}

export default function App() {
  const [r, setR] = useState(route);
  useEffect(() => {
    const on = () => setR(route());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  if (r.kind === 'customer') return <CustomerUpload shopId={r.shopId} />;
  if (r.kind === 'auth') return <AuthView mode={r.mode} onDone={() => { location.hash = '#/'; location.reload(); }} />;
  const session = getSession();
  if (!session) return <AuthView mode="login" onDone={() => location.reload()} />;
  return <Dashboard shopId={session} />;
}
