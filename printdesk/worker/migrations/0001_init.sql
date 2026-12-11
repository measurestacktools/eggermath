CREATE TABLE IF NOT EXISTS shops (
  id TEXT PRIMARY KEY,              -- unique shop slug used in QR / upload URL
  name TEXT NOT NULL,
  owner TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT DEFAULT '',
  address TEXT DEFAULT '',
  initials TEXT NOT NULL DEFAULT 'PD',
  plan TEXT NOT NULL DEFAULT 'Free',
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  shop_id TEXT NOT NULL REFERENCES shops(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  pass_hash TEXT NOT NULL            -- PBKDF2 hash (never plaintext)
);
CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,               -- secure random device identifier (UUID)
  shop_id TEXT NOT NULL REFERENCES shops(id),
  number TEXT NOT NULL,              -- "0001" — unique per shop
  first_seen INTEGER NOT NULL,
  last_seen INTEGER NOT NULL,
  orders INTEGER NOT NULL DEFAULT 0,
  UNIQUE (shop_id, number)
);
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  shop_id TEXT NOT NULL REFERENCES shops(id),
  order_no TEXT NOT NULL,            -- e.g. "AJ-1001" — separate from customer number
  customer_id TEXT NOT NULL REFERENCES customers(id),
  customer_number TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New',
  note TEXT DEFAULT '',
  created_at INTEGER NOT NULL,
  UNIQUE (shop_id, order_no)
);
CREATE TABLE IF NOT EXISTS files (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id),
  shop_id TEXT NOT NULL REFERENCES shops(id),
  name TEXT NOT NULL,
  size INTEGER NOT NULL,
  type TEXT NOT NULL DEFAULT 'application/octet-stream',
  r2_key TEXT NOT NULL UNIQUE,
  uploaded_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  deleted INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS file_extensions (
  id TEXT PRIMARY KEY,
  file_id TEXT NOT NULL REFERENCES files(id),
  extended_at INTEGER NOT NULL,
  by_who TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS activity (
  id TEXT PRIMARY KEY,
  shop_id TEXT NOT NULL REFERENCES shops(id),
  text TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS counters (
  shop_id TEXT NOT NULL,
  kind TEXT NOT NULL,                -- 'customer' | 'order'
  value INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (shop_id, kind)
);
CREATE INDEX IF NOT EXISTS idx_orders_shop ON orders(shop_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_files_expiry ON files(expires_at) WHERE deleted = 0;
