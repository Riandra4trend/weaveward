import {
	index,
	integer,
	primaryKey,
	type SQLiteColumn,
	type SQLiteTableExtraConfigValue,
	sqliteTable,
	text,
	uniqueIndex,
} from "drizzle-orm/sqlite-core";
import { CMS_ARTICLE_STATUS, CMS_ARTICLE_STATUSES } from "@/lib/cms/constants";
import { users } from "./accounts";
import {
	BOOLEAN,
	CASCADE,
	DB_TABLE,
	TIMESTAMP_MS,
	timestamps,
} from "./columns";

export const categories = sqliteTable(
	DB_TABLE.CATEGORIES,
	{
		id: text("id").primaryKey(),
		name: text("name").notNull(),
		slug: text("slug").notNull(),
		description: text("description"),
		sortOrder: integer("sort_order").notNull().default(0),
	},
	(table): SQLiteTableExtraConfigValue[] => [
		uniqueIndex("categories_slug_unique").on(table.slug),
	],
);

export const tags = sqliteTable(
	DB_TABLE.TAGS,
	{
		id: text("id").primaryKey(),
		name: text("name").notNull(),
		slug: text("slug").notNull(),
	},
	(table): SQLiteTableExtraConfigValue[] => [
		uniqueIndex("tags_slug_unique").on(table.slug),
	],
);

export const articles = sqliteTable(
	DB_TABLE.ARTICLES,
	{
		id: text("id").primaryKey(),
		title: text("title").notNull(),
		slug: text("slug").notNull(),
		bodyMd: text("body_md").notNull(),
		excerpt: text("excerpt").notNull(),
		thumbnailUrl: text("thumbnail_url").notNull(),
		thumbnailAlt: text("thumbnail_alt").notNull(),
		ogImageUrl: text("og_image_url"),
		categoryId: text("category_id")
			.notNull()
			.references((): SQLiteColumn => categories.id),
		authorId: text("author_id")
			.notNull()
			.references((): SQLiteColumn => users.id),
		serviceSlug: text("service_slug").notNull(),
		status: text("status", { enum: CMS_ARTICLE_STATUSES })
			.notNull()
			.default(CMS_ARTICLE_STATUS.DRAFT),
		publishedAt: integer("published_at", TIMESTAMP_MS),
		metaTitle: text("meta_title"),
		metaDescription: text("meta_description"),
		canonicalUrl: text("canonical_url"),
		noindex: integer("noindex", BOOLEAN).notNull().default(false),
		wordCount: integer("word_count").notNull().default(0),
		readingMinutes: integer("reading_minutes").notNull().default(1),
		...timestamps,
	},
	(table): SQLiteTableExtraConfigValue[] => [
		uniqueIndex("articles_slug_unique").on(table.slug),
		index("articles_visible_idx").on(table.status, table.publishedAt),
		index("articles_category_idx").on(table.categoryId, table.publishedAt),
		index("articles_service_idx").on(table.serviceSlug, table.publishedAt),
	],
);

export const articleTags = sqliteTable(
	DB_TABLE.ARTICLE_TAGS,
	{
		articleId: text("article_id")
			.notNull()
			.references((): SQLiteColumn => articles.id, CASCADE),
		tagId: text("tag_id")
			.notNull()
			.references((): SQLiteColumn => tags.id, CASCADE),
	},
	(table): SQLiteTableExtraConfigValue[] => [
		primaryKey({ columns: [table.articleId, table.tagId] }),
		index("article_tags_tag_idx").on(table.tagId),
	],
);
