import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { BOOLEAN, DB_TABLE, TIMESTAMP_MS } from "./columns";

export const contactPersons = sqliteTable(DB_TABLE.CONTACT_PERSONS, {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
	role: text("role").notNull(),
	photoUrl: text("photo_url"),
	whatsapp: text("whatsapp").notNull().default(""),
	email: text("email").notNull().default(""),
	officeHours: text("office_hours").notNull().default(""),
	isPrimary: integer("is_primary", BOOLEAN).notNull().default(true),
	updatedAt: integer("updated_at", TIMESTAMP_MS).notNull(),
});

export const redirects = sqliteTable(DB_TABLE.REDIRECTS, {
	fromPath: text("from_path").primaryKey(),
	toPath: text("to_path").notNull(),
	createdAt: integer("created_at", TIMESTAMP_MS).notNull(),
});

export const rateLimits = sqliteTable(DB_TABLE.RATE_LIMITS, {
	key: text("key").primaryKey(),
	count: integer("count").notNull(),
	resetAt: integer("reset_at", TIMESTAMP_MS).notNull(),
});
