import {
	index,
	type SQLiteTableExtraConfigValue,
	sqliteTable,
	text,
} from "drizzle-orm/sqlite-core";
import { LEAD_STATUS, LEAD_STATUSES } from "@/lib/data/types";
import { DB_TABLE, JSON_TEXT, timestamps } from "./columns";

export const leads = sqliteTable(
	DB_TABLE.LEADS,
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
		utm: text("utm", JSON_TEXT).$type<Record<string, string>>(),
		status: text("status", { enum: LEAD_STATUSES })
			.notNull()
			.default(LEAD_STATUS.NEW),
		notes: text("notes"),
		ipHash: text("ip_hash"),
		userAgent: text("user_agent"),
		...timestamps,
	},
	(table): SQLiteTableExtraConfigValue[] => [
		index("leads_status_idx").on(table.status, table.createdAt),
		index("leads_created_idx").on(table.createdAt),
	],
);
