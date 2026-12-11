# PrintDesk

Print-file intake for Xerox & printing shops in India. Customers scan the shop QR code,
pick files (or scan documents with the camera), and the order appears in the shopkeeper
dashboard. No customer registration. Files auto-expire 24 hours after upload.

- Production app: `printdesk.eggermath.com` (subdomain of the existing domain)
- Frontend: Vite + React + TypeScript PWA (installable on Android & desktop)
- Backend: Cloudflare Worker + D1 + R2 (`worker/`)
- This folder is fully separate from the Eggermath site — deploying PrintDesk does not touch it.

## Run locally (demo mode — no credentials needed)

```bash
cd printdesk
npm install
npm run dev        # http://localhost:5174
```

Demo mode stores everything in the browser (localStorage + IndexedDB for file blobs),
seeds a sample shop with orders, and works end-to-end: register a shop, open the customer
upload page (`#/s/<shop-id>`), submit files from a second tab, and watch the dashboard update
live via BroadcastChannel. "Try instantly with demo data" on the login screen loads the sample shop.

Try it:
1. Open the app → demo login (demo@printdesk.local / demo1234)
2. Go to **Shop QR Code** → open the link / scan with your phone
3. Upload files as a customer → the order appears in the dashboard instantly

## Production architecture (Cloudflare)

| Concern | Choice | Notes |
|---|---|---|
| Frontend | Cloudflare Pages or Workers static assets | Same build (`npm run build`) |
| API | Cloudflare Worker (`worker/src/index.ts`) | Auth, orders, uploads, signed downloads |
| Database | Cloudflare D1 (`worker/migrations/0001_init.sql`) | Shops, users, customers, orders, files, expiry, extensions |
| Files | Cloudflare R2 (private bucket) | No public URLs; worker streams downloads |
| Auth | Email + PBKDF2 hashing + HS256 JWT (7 days) | `JWT_SECRET` env secret |
| Realtime | BroadcastChannel locally; production: poll `/api/orders` every ~15s or add a Durable Object WebSocket channel per shop | Worker has no built-in pub/sub |
| Expiry cleanup | Cron Trigger every 10 minutes (deleted from R2, history kept) | Never promises exact-second deletion |
| Payments | Razorpay (Subscription page) | Needs `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` |

### Upload protocol (resumable, chunked)
1. `POST /api/uploads/initiate` — `{shopId, deviceId, note, files:[{name,size,type}]}` → `{uploadId}`. Server validates type + 200 MB max; browser metadata is never trusted alone (size is recomputed at assembly).
2. `PUT /api/uploads/:uploadId/parts/:n` — upload each chunk. Part numbering: file *i* (0-based) uses parts `i*100+1 … i*100+k` (1-indexed within the file). A failed part can be re-sent without restarting.
3. `POST /api/uploads/:uploadId/complete` — assembles files into private R2 keys, creates the order, and starts each file's 24-hour timer **only now**. If any part is missing, no order is created.

### Downloads
`GET /api/files/:id/download-url` (authenticated, shop-scoped) returns a 5-minute HMAC-signed link.
Files are never auto-downloaded to the shopkeeper's device.

### Customer identity
On first visit to a shop, the browser stores a secure random UUID (`pd_device_<shopId>`).
The server maps it to the next customer number for that shop (`0001`, `0002`, …).
No IP, phone or email is used. Clearing browser storage or switching devices creates a new number — this is explained on the upload page.

## Deploy (Cloudflare)

```bash
cd printdesk/worker
npx wrangler r2 bucket create printdesk-files
npx wrangler d1 create printdesk-db        # paste database_id into wrangler.toml
npx wrangler d1 migrations apply printdesk-db --remote
npx wrangler secret put JWT_SECRET
npx wrangler secret put RAZORPAY_KEY_ID    # optional, for subscriptions
npx wrangler secret put RAZORPAY_KEY_SECRET # optional
npx wrangler deploy
```

Frontend: `npm run build` in `printdesk/`, then deploy `dist/` to Cloudflare Pages
(project `printdesk`, custom domain `printdesk.eggermath.com`) and set `VITE_API_BASE_URL`
to the Worker URL if you want the deployed frontend to talk to the Worker instead of demo mode.

## Environment variables

| Name | Where | Purpose |
|---|---|---|
| `JWT_SECRET` | Worker secret | Signs auth tokens + download links |
| `APP_BASE_URL` | Worker vars | Base URL used in shop upload links |
| `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` | Worker secrets | Subscription payments |
| `VITE_API_BASE_URL` | Frontend build | Worker API base (optional; unset = demo mode) |

## Cloudflare limitations to know
- Workers free plan: 10 ms CPU per request (paid: higher) — chunk proxying keeps CPU low; very large single-request uploads should use the part protocol above, not one giant POST.
- D1 has row-size and query limits suited to order metadata, not file storage (hence R2).
- R2 has no native presigned URLs through the Workers binding — downloads are proxied/signed by the Worker.
- Cron minimum interval is 1 minute on paid plans (10 minutes here).
- WebSocket realtime needs Durable Objects; the simpler production option is short polling.

## Scripts
`npm run dev` · `npm run build` (type-check + build) · `npm run typecheck` · `npm run preview`
