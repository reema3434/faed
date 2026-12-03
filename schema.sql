CREATE TABLE organizations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  region TEXT NOT NULL,
  logo_url TEXT,
  language TEXT DEFAULT 'ar',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE listings (
  id TEXT PRIMARY KEY,
  organization_id TEXT NOT NULL REFERENCES organizations(id),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  material_type TEXT NOT NULL,
  shape TEXT NOT NULL,
  color TEXT NOT NULL,
  treatment TEXT NOT NULL,
  moisture_pct REAL,
  impurities_pct REAL,
  available_qty_kg REAL NOT NULL,
  price_per_kg REAL NOT NULL,
  allow_partial BOOLEAN DEFAULT FALSE,
  min_order_qty_kg REAL,
  pickup_location TEXT NOT NULL,
  status TEXT DEFAULT 'available'
);

CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  listing_id TEXT NOT NULL REFERENCES listings(id),
  buyer_org_id TEXT NOT NULL REFERENCES organizations(id),
  seller_org_id TEXT NOT NULL REFERENCES organizations(id),
  requested_qty_kg REAL NOT NULL,
  subtotal_price REAL NOT NULL,
  estimated_shipping REAL DEFAULT 0,
  net_seller_payout REAL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE conversations (
  id TEXT PRIMARY KEY,
  buyer_org_id TEXT NOT NULL REFERENCES organizations(id),
  seller_org_id TEXT NOT NULL REFERENCES organizations(id),
  listing_id TEXT REFERENCES listings(id),
  last_message_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE messages (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL REFERENCES conversations(id),
  sender_org_id TEXT NOT NULL REFERENCES organizations(id),
  body TEXT NOT NULL,
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);