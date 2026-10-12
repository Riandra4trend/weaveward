CREATE TABLE IF NOT EXISTS cms_articles (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL,
  source_slug TEXT UNIQUE,
  version INTEGER NOT NULL,
  deleted INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  payload_json TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS cms_active_article_slug ON cms_articles(slug) WHERE deleted = 0;
CREATE TABLE IF NOT EXISTS cms_login_attempts (id TEXT PRIMARY KEY, ip_hash TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS cms_login_attempt_window ON cms_login_attempts(created_at, ip_hash);
CREATE TABLE IF NOT EXISTS cms_sessions (id TEXT PRIMARY KEY, expires_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS cms_session_expiry ON cms_sessions(expires_at);
CREATE TABLE IF NOT EXISTS cms_media (id TEXT PRIMARY KEY, mime_type TEXT NOT NULL, created_at TEXT NOT NULL, bytes BLOB NOT NULL);
