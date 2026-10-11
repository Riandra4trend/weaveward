CREATE TABLE IF NOT EXISTS weaveward_leads (
  id TEXT PRIMARY KEY,
  created_at INTEGER NOT NULL,
  ip_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New',
  payload_json TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS weaveward_leads_rate_limit
  ON weaveward_leads (ip_hash, created_at);
