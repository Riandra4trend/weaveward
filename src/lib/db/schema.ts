import { index, integer, primaryKey, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

// Cloudflare D1 (SQLite). Timestamps are stored as integer milliseconds and read as Date.
// Tokens (sessions, password resets) are stored only as SHA-256 hashes.

const timestamps = {
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
};

export const users = sqliteTable(
  "users",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    /** Always stored lowercase. */
    email: text("email").notNull(),
    role: text("role", { enum: ["admin", "editor"] }).notNull().default("editor"),
    /** Job title and bio for the article author box. */
    title: text("title"),
    bio: text("bio"),
    avatarUrl: text("avatar_url"),
    /** Null means the account cannot log in (for example an editorial byline). */
    passwordHash: text("password_hash"),
    /** TOTP secret, encrypted with AUTH_SECRET. */
    totpSecret: text("totp_secret"),
    totpEnabled: integer("totp_enabled", { mode: "boolean" }).notNull().default(false),
    /** SHA-256 hashes of unused one-time recovery codes. */
    recoveryCodes: text("recovery_codes", { mode: "json" }).$type<string[]>(),
    failedAttempts: integer("failed_attempts").notNull().default(0),
    lockedUntil: integer("locked_until", { mode: "timestamp_ms" }),
    lastLoginAt: integer("last_login_at", { mode: "timestamp_ms" }),
    ...timestamps,
  },
  (t) => [uniqueIndex("users_email_unique").on(t.email)],
);

export const sessions = sqliteTable(
  "sessions",
  {
    /** SHA-256 (hex) of the session token held in the cookie. */
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** True between a correct password and a correct TOTP code. */
    mfaPending: integer("mfa_pending", { mode: "boolean" }).notNull().default(false),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
    lastSeenAt: integer("last_seen_at", { mode: "timestamp_ms" }).notNull(),
    /** Absolute expiry, independent of activity. */
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    userAgent: text("user_agent"),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

export const passwordResets = sqliteTable(
  "password_resets",
  {
    /** SHA-256 (hex) of the emailed token. */
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    usedAt: integer("used_at", { mode: "timestamp_ms" }),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [index("password_resets_user_idx").on(t.userId)],
);

export const categories = sqliteTable(
  "categories",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    description: text("description"),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (t) => [uniqueIndex("categories_slug_unique").on(t.slug)],
);

export const tags = sqliteTable(
  "tags",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
  },
  (t) => [uniqueIndex("tags_slug_unique").on(t.slug)],
);

export const articles = sqliteTable(
  "articles",
  {
    id: text("id").primaryKey(),
    title: text("title").notNull(),
    slug: text("slug").notNull(),
    bodyMd: text("body_md").notNull(),
    excerpt: text("excerpt").notNull(),
    thumbnailUrl: text("thumbnail_url").notNull(),
    thumbnailAlt: text("thumbnail_alt").notNull(),
    /** 1200 x 630 JPEG used for og:image; falls back to the thumbnail. */
    ogImageUrl: text("og_image_url"),
    categoryId: text("category_id")
      .notNull()
      .references(() => categories.id),
    authorId: text("author_id")
      .notNull()
      .references(() => users.id),
    /** Service page the closing call to action links to. */
    serviceSlug: text("service_slug").notNull(),
    status: text("status", { enum: ["draft", "published"] }).notNull().default("draft"),
    /** Publish date; a future date with status "published" means scheduled. */
    publishedAt: integer("published_at", { mode: "timestamp_ms" }),
    metaTitle: text("meta_title"),
    metaDescription: text("meta_description"),
    canonicalUrl: text("canonical_url"),
    noindex: integer("noindex", { mode: "boolean" }).notNull().default(false),
    wordCount: integer("word_count").notNull().default(0),
    readingMinutes: integer("reading_minutes").notNull().default(1),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("articles_slug_unique").on(t.slug),
    index("articles_visible_idx").on(t.status, t.publishedAt),
    index("articles_category_idx").on(t.categoryId, t.publishedAt),
    index("articles_service_idx").on(t.serviceSlug, t.publishedAt),
  ],
);

export const articleTags = sqliteTable(
  "article_tags",
  {
    articleId: text("article_id")
      .notNull()
      .references(() => articles.id, { onDelete: "cascade" }),
    tagId: text("tag_id")
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.articleId, t.tagId] }), index("article_tags_tag_idx").on(t.tagId)],
);

export const media = sqliteTable(
  "media",
  {
    id: text("id").primaryKey(),
    /** R2 object key of the largest variant, e.g. media/2026/10/ab12cd-1600x900.webp */
    key: text("key").notNull(),
    url: text("url").notNull(),
    alt: text("alt").notNull().default(""),
    width: integer("width").notNull(),
    height: integer("height").notNull(),
    contentType: text("content_type").notNull(),
    size: integer("size").notNull(),
    /** Other stored objects that belong to this item (sized variants, og jpeg). */
    variantKeys: text("variant_keys", { mode: "json" }).$type<string[]>(),
    uploadedBy: text("uploaded_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [index("media_created_idx").on(t.createdAt)],
);

export const leads = sqliteTable(
  "leads",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    company: text("company"),
    email: text("email").notNull(),
    whatsapp: text("whatsapp").notNull(),
    service: text("service").notNull(),
    budget: text("budget"),
    message: text("message").notNull(),
    sourceUrl: text("source_url"),
    utm: text("utm", { mode: "json" }).$type<Record<string, string>>(),
    status: text("status", { enum: ["new", "contacted", "qualified", "won", "lost"] })
      .notNull()
      .default("new"),
    notes: text("notes"),
    /** HMAC of the client IP, kept for abuse handling only. */
    ipHash: text("ip_hash"),
    userAgent: text("user_agent"),
    ...timestamps,
  },
  (t) => [index("leads_status_idx").on(t.status, t.createdAt), index("leads_created_idx").on(t.createdAt)],
);

export const contactPersons = sqliteTable("contact_persons", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  photoUrl: text("photo_url"),
  whatsapp: text("whatsapp").notNull().default(""),
  email: text("email").notNull().default(""),
  officeHours: text("office_hours").notNull().default(""),
  isPrimary: integer("is_primary", { mode: "boolean" }).notNull().default(true),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});

export const redirects = sqliteTable("redirects", {
  fromPath: text("from_path").primaryKey(),
  toPath: text("to_path").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

/** Fixed-window counters, e.g. "lead:<ipHash>" (5 per hour) or "login:<ipHash>". */
export const rateLimits = sqliteTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  resetAt: integer("reset_at", { mode: "timestamp_ms" }).notNull(),
});
