import { CMS_LOGIN_LIMIT } from "../constants";

export const CMS_SQL = {
	LIST_ARTICLES: "SELECT payload_json FROM cms_articles",
	INSERT_ARTICLE:
		"INSERT INTO cms_articles (id,slug,source_slug,version,deleted,updated_at,payload_json) VALUES (?,?,?,?,?,?,?)",
	UPDATE_ARTICLE:
		"UPDATE cms_articles SET slug=?,version=?,deleted=?,updated_at=?,payload_json=? WHERE id=? AND version=? AND deleted=0",
	PRUNE_ATTEMPTS: "DELETE FROM cms_login_attempts WHERE created_at <= ?",
	RESERVE_ATTEMPT: `INSERT INTO cms_login_attempts (id,ip_hash,created_at) SELECT ?,?,?
        WHERE (SELECT COUNT(*) FROM cms_login_attempts WHERE created_at > ?) < ${CMS_LOGIN_LIMIT.TOTAL}
        AND (SELECT COUNT(*) FROM cms_login_attempts WHERE ip_hash=? AND created_at > ?) < ${CMS_LOGIN_LIMIT.PER_CLIENT}`,
	PRUNE_SESSIONS: "DELETE FROM cms_sessions WHERE expires_at <= ?",
	INSERT_SESSION: "INSERT INTO cms_sessions (id,expires_at) VALUES (?,?)",
	FIND_SESSION: "SELECT id FROM cms_sessions WHERE id=? AND expires_at > ?",
	DELETE_SESSION: "DELETE FROM cms_sessions WHERE id=?",
	INSERT_MEDIA:
		"INSERT INTO cms_media (id,mime_type,created_at,bytes) VALUES (?,?,?,?)",
	FIND_MEDIA: "SELECT id,mime_type,created_at,bytes FROM cms_media WHERE id=?",
} as const;

export const UNIQUE_VIOLATION = /UNIQUE constraint|PRIMARY KEY/i;
