CREATE TABLE IF NOT EXISTS mp_customer_preferences (
  customer_id TEXT PRIMARY KEY REFERENCES mp_customers (id) ON DELETE CASCADE,
  product_updates INTEGER NOT NULL DEFAULT 1 CHECK (product_updates IN (0, 1)),
  terms_accepted_at INTEGER,
  deletion_requested_at INTEGER,
  deletion_reason TEXT,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS mp_customer_preferences_deletion ON mp_customer_preferences (deletion_requested_at);
