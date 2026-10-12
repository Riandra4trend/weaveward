import {
	index,
	integer,
	type SQLiteColumn,
	type SQLiteTableExtraConfigValue,
	sqliteTable,
	text,
} from "drizzle-orm/sqlite-core";
import { users } from "./accounts";
import { DB_TABLE, JSON_TEXT, SET_NULL, TIMESTAMP_MS } from "./columns";

export const media = sqliteTable(
	DB_TABLE.MEDIA,
	{
		id: text("id").primaryKey(),
		key: text("key").notNull(),
		url: text("url").notNull(),
		alt: text("alt").notNull().default(""),
		width: integer("width").notNull(),
		height: integer("height").notNull(),
		contentType: text("content_type").notNull(),
		size: integer("size").notNull(),
		variantKeys: text("variant_keys", JSON_TEXT).$type<string[]>(),
		uploadedBy: text("uploaded_by").references(
			(): SQLiteColumn => users.id,
			SET_NULL,
		),
		createdAt: integer("created_at", TIMESTAMP_MS).notNull(),
	},
	(table): SQLiteTableExtraConfigValue[] => [
		index("media_created_idx").on(table.createdAt),
	],
);
