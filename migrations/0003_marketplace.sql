CREATE TABLE IF NOT EXISTS mp_categories (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS mp_products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  category_slug TEXT NOT NULL REFERENCES mp_categories (slug),
  source TEXT NOT NULL CHECK (source IN ('existing', 'template')),
  study_slug TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  featured INTEGER NOT NULL DEFAULT 0 CHECK (featured IN (0, 1)),
  sort_order INTEGER NOT NULL DEFAULT 0,
  thumbnail TEXT,
  preview_json TEXT NOT NULL DEFAULT '[]',
  gallery_json TEXT NOT NULL DEFAULT '[]',
  live_demo_url TEXT,
  figma_url TEXT,
  figma_status TEXT NOT NULL DEFAULT 'unavailable' CHECK (figma_status IN ('available', 'pending', 'review', 'unavailable')),
  source_status TEXT NOT NULL DEFAULT 'unavailable' CHECK (source_status IN ('available', 'pending', 'review', 'unavailable')),
  design_object_key TEXT,
  design_file_size INTEGER CHECK (design_file_size IS NULL OR design_file_size >= 0),
  repo_url TEXT,
  source_object_key TEXT,
  source_file_size INTEGER CHECK (source_file_size IS NULL OR source_file_size >= 0),
  stack_json TEXT NOT NULL DEFAULT '[]',
  tags_json TEXT NOT NULL DEFAULT '[]',
  palette_json TEXT NOT NULL DEFAULT '[]',
  review_notes TEXT NOT NULL DEFAULT '',
  popularity INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  published_at INTEGER
);

CREATE INDEX IF NOT EXISTS mp_products_catalog ON mp_products (status, category_slug, sort_order);
CREATE INDEX IF NOT EXISTS mp_products_featured ON mp_products (status, featured, sort_order);
CREATE INDEX IF NOT EXISTS mp_products_popular ON mp_products (status, popularity);
CREATE INDEX IF NOT EXISTS mp_products_newest ON mp_products (status, published_at);
CREATE INDEX IF NOT EXISTS mp_products_source ON mp_products (status, source);
CREATE INDEX IF NOT EXISTS mp_products_study ON mp_products (study_slug);

CREATE TABLE IF NOT EXISTS mp_prices (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES mp_products (id) ON DELETE CASCADE,
  option TEXT NOT NULL CHECK (option IN ('design', 'source', 'bundle')),
  amount_idr INTEGER NOT NULL CHECK (amount_idr >= 0),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  UNIQUE (product_id, option)
);

CREATE INDEX IF NOT EXISTS mp_prices_amount ON mp_prices (option, amount_idr);

CREATE TABLE IF NOT EXISTS mp_licenses (
  tier TEXT PRIMARY KEY CHECK (tier IN ('personal', 'commercial', 'extended', 'agency')),
  name TEXT NOT NULL,
  multiplier_bp INTEGER NOT NULL CHECK (multiplier_bp > 0),
  summary TEXT NOT NULL DEFAULT '',
  terms TEXT NOT NULL DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS mp_customers (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL DEFAULT '',
  password_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled')),
  email_verified_at INTEGER,
  last_login_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS mp_customer_sessions (
  id TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES mp_customers (id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  last_seen_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS mp_customer_sessions_customer ON mp_customer_sessions (customer_id);
CREATE INDEX IF NOT EXISTS mp_customer_sessions_expiry ON mp_customer_sessions (expires_at);

CREATE TABLE IF NOT EXISTS mp_auth_tokens (
  id TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES mp_customers (id) ON DELETE CASCADE,
  purpose TEXT NOT NULL CHECK (purpose IN ('verify', 'reset')),
  token_hash TEXT NOT NULL UNIQUE,
  expires_at INTEGER NOT NULL,
  used_at INTEGER,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS mp_auth_tokens_customer ON mp_auth_tokens (customer_id, purpose);

CREATE TABLE IF NOT EXISTS mp_discounts (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE COLLATE NOCASE,
  description TEXT NOT NULL DEFAULT '',
  kind TEXT NOT NULL CHECK (kind IN ('percent', 'fixed')),
  value INTEGER NOT NULL CHECK (value > 0),
  min_subtotal_idr INTEGER NOT NULL DEFAULT 0 CHECK (min_subtotal_idr >= 0),
  max_redemptions INTEGER CHECK (max_redemptions IS NULL OR max_redemptions > 0),
  redemptions INTEGER NOT NULL DEFAULT 0,
  starts_at INTEGER,
  ends_at INTEGER,
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS mp_orders (
  id TEXT PRIMARY KEY,
  order_number TEXT NOT NULL UNIQUE,
  customer_id TEXT REFERENCES mp_customers (id) ON DELETE SET NULL,
  email TEXT NOT NULL COLLATE NOCASE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed', 'expired', 'cancelled', 'refunded')),
  subtotal_idr INTEGER NOT NULL CHECK (subtotal_idr >= 0),
  discount_idr INTEGER NOT NULL DEFAULT 0 CHECK (discount_idr >= 0),
  total_idr INTEGER NOT NULL CHECK (total_idr >= 0),
  discount_code TEXT,
  payment_type TEXT,
  midtrans_transaction_id TEXT,
  midtrans_transaction_status TEXT,
  midtrans_fraud_status TEXT,
  midtrans_snap_token TEXT,
  midtrans_redirect_url TEXT,
  paid_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS mp_orders_customer ON mp_orders (customer_id, created_at);
CREATE INDEX IF NOT EXISTS mp_orders_email ON mp_orders (email, created_at);
CREATE INDEX IF NOT EXISTS mp_orders_status ON mp_orders (status, created_at);

CREATE TABLE IF NOT EXISTS mp_order_items (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES mp_orders (id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES mp_products (id),
  product_slug TEXT NOT NULL,
  product_name TEXT NOT NULL,
  option TEXT NOT NULL CHECK (option IN ('design', 'source', 'bundle')),
  license_tier TEXT NOT NULL,
  license_name TEXT NOT NULL,
  multiplier_bp INTEGER NOT NULL,
  base_price_idr INTEGER NOT NULL CHECK (base_price_idr >= 0),
  unit_price_idr INTEGER NOT NULL CHECK (unit_price_idr >= 0),
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  line_total_idr INTEGER NOT NULL CHECK (line_total_idr >= 0),
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS mp_order_items_order ON mp_order_items (order_id);
CREATE INDEX IF NOT EXISTS mp_order_items_product ON mp_order_items (product_id);

CREATE TABLE IF NOT EXISTS mp_payment_events (
  id TEXT PRIMARY KEY,
  order_number TEXT NOT NULL,
  transaction_id TEXT NOT NULL,
  transaction_status TEXT NOT NULL,
  fraud_status TEXT,
  status_code TEXT,
  gross_amount TEXT,
  payment_type TEXT,
  origin TEXT NOT NULL CHECK (origin IN ('notification', 'status_sync')),
  signature_valid INTEGER NOT NULL CHECK (signature_valid IN (0, 1)),
  raw_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  UNIQUE (transaction_id, transaction_status)
);

CREATE INDEX IF NOT EXISTS mp_payment_events_order ON mp_payment_events (order_number, created_at);

CREATE TABLE IF NOT EXISTS mp_entitlements (
  id TEXT PRIMARY KEY,
  customer_id TEXT REFERENCES mp_customers (id) ON DELETE SET NULL,
  email TEXT NOT NULL COLLATE NOCASE,
  order_item_id TEXT NOT NULL REFERENCES mp_order_items (id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES mp_products (id),
  kind TEXT NOT NULL CHECK (kind IN ('design', 'source')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'granted', 'revoked')),
  granted_at INTEGER,
  revoked_at INTEGER,
  revoke_reason TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  UNIQUE (order_item_id, kind)
);

CREATE INDEX IF NOT EXISTS mp_entitlements_customer ON mp_entitlements (customer_id, status);
CREATE INDEX IF NOT EXISTS mp_entitlements_email ON mp_entitlements (email);
CREATE INDEX IF NOT EXISTS mp_entitlements_product ON mp_entitlements (product_id, kind);

CREATE TABLE IF NOT EXISTS mp_deliveries (
  id TEXT PRIMARY KEY,
  entitlement_id TEXT REFERENCES mp_entitlements (id) ON DELETE CASCADE,
  order_id TEXT REFERENCES mp_orders (id) ON DELETE CASCADE,
  channel TEXT NOT NULL CHECK (channel IN ('email', 'download')),
  kind TEXT NOT NULL CHECK (kind IN ('receipt', 'design_file', 'source_file', 'bundle')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed', 'manual', 'skipped')),
  attempts INTEGER NOT NULL DEFAULT 0,
  last_error TEXT,
  last_attempt_at INTEGER,
  completed_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  CHECK (entitlement_id IS NOT NULL OR order_id IS NOT NULL)
);

CREATE INDEX IF NOT EXISTS mp_deliveries_status ON mp_deliveries (status, updated_at);
CREATE INDEX IF NOT EXISTS mp_deliveries_order ON mp_deliveries (order_id);
CREATE INDEX IF NOT EXISTS mp_deliveries_entitlement ON mp_deliveries (entitlement_id);

CREATE TABLE IF NOT EXISTS mp_email_log (
  id TEXT PRIMARY KEY,
  recipient TEXT NOT NULL,
  template TEXT NOT NULL,
  subject TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('sent', 'failed', 'skipped')),
  provider_id TEXT,
  error TEXT,
  order_id TEXT,
  customer_id TEXT,
  delivery_id TEXT,
  attachment_count INTEGER NOT NULL DEFAULT 0 CHECK (attachment_count >= 0),
  attachment_bytes INTEGER NOT NULL DEFAULT 0 CHECK (attachment_bytes >= 0),
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS mp_email_log_created ON mp_email_log (created_at);
CREATE INDEX IF NOT EXISTS mp_email_log_order ON mp_email_log (order_id);
CREATE INDEX IF NOT EXISTS mp_email_log_delivery ON mp_email_log (delivery_id);

CREATE TABLE IF NOT EXISTS mp_product_releases (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES mp_products (id) ON DELETE CASCADE,
  version TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  released_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  UNIQUE (product_id, version)
);

CREATE INDEX IF NOT EXISTS mp_product_releases_product ON mp_product_releases (product_id, released_at);

CREATE TABLE IF NOT EXISTS mp_rate_limits (
  id TEXT PRIMARY KEY,
  bucket TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS mp_rate_limits_bucket ON mp_rate_limits (bucket, created_at);

INSERT OR IGNORE INTO mp_licenses (tier, name, multiplier_bp, summary, terms, active, sort_order, updated_at) VALUES
  ('personal', 'Personal', 10000, 'One end product for yourself or a single non-commercial project.', 'Use the purchased files to build one end product for yourself. The end product may not be sold or used to earn revenue. Reselling or redistributing the files, alone or as a template, is not permitted.', 1, 1, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
  ('commercial', 'Commercial', 15000, 'One end product for your own business or one client.', 'Use the purchased files to build one end product for your business or for one client, including products that earn revenue. Reselling or redistributing the files, alone or as a template, is not permitted.', 1, 2, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
  ('extended', 'Extended', 30000, 'One end product that is sold to many end users.', 'Use the purchased files to build one end product that is itself sold to end users, such as a paid SaaS or a product with paid access. Reselling or redistributing the files, alone or as a template, is not permitted.', 1, 3, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
  ('agency', 'Agency', 50000, 'Unlimited end products for your clients.', 'Use the purchased files to build any number of end products for your own clients. Reselling or redistributing the files, alone or as a template, is not permitted.', 1, 4, CAST(strftime('%s', 'now') AS INTEGER) * 1000);

INSERT OR IGNORE INTO mp_categories (slug, name, description, sort_order, created_at, updated_at) VALUES
  ('e-commerce', 'E-commerce', 'Online stores and marketplaces with catalogues, carts and checkout flows.', 1, CAST(strftime('%s', 'now') AS INTEGER) * 1000, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
  ('company-profile', 'Company profile', 'Company and brand profile websites.', 2, CAST(strftime('%s', 'now') AS INTEGER) * 1000, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
  ('web-application', 'Web application', 'Interactive web applications with accounts, dashboards and workflows.', 3, CAST(strftime('%s', 'now') AS INTEGER) * 1000, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
  ('business-website', 'Business website', 'Websites for service businesses, clinics, schools and property.', 4, CAST(strftime('%s', 'now') AS INTEGER) * 1000, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
  ('booking', 'Booking', 'Booking flows for hotels, tours and appointments.', 5, CAST(strftime('%s', 'now') AS INTEGER) * 1000, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
  ('3d-experience', '3D experience', 'Websites built around interactive 3D scenes.', 6, CAST(strftime('%s', 'now') AS INTEGER) * 1000, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
  ('business-app', 'Business app', 'Operational apps such as point of sale, ERP and CRM.', 7, CAST(strftime('%s', 'now') AS INTEGER) * 1000, CAST(strftime('%s', 'now') AS INTEGER) * 1000);
