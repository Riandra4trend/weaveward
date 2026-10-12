import { integer } from "drizzle-orm/sqlite-core";

export const DB_TABLE = {
	USERS: "users",
	SESSIONS: "sessions",
	PASSWORD_RESETS: "password_resets",
	CATEGORIES: "categories",
	TAGS: "tags",
	ARTICLES: "articles",
	ARTICLE_TAGS: "article_tags",
	MEDIA: "media",
	LEADS: "leads",
	CONTACT_PERSONS: "contact_persons",
	REDIRECTS: "redirects",
	RATE_LIMITS: "rate_limits",
} as const;

export const TIMESTAMP_MS = { mode: "timestamp_ms" } as const;

export const BOOLEAN = { mode: "boolean" } as const;

export const JSON_TEXT = { mode: "json" } as const;

export const CASCADE = { onDelete: "cascade" } as const;

export const SET_NULL = { onDelete: "set null" } as const;

export const timestamps = {
	createdAt: integer("created_at", TIMESTAMP_MS).notNull(),
	updatedAt: integer("updated_at", TIMESTAMP_MS).notNull(),
};
