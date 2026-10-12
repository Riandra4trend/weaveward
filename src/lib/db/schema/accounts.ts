import {
	index,
	integer,
	type SQLiteColumn,
	type SQLiteTableExtraConfigValue,
	sqliteTable,
	text,
	uniqueIndex,
} from "drizzle-orm/sqlite-core";
import { USER_ROLE, USER_ROLES } from "@/lib/data/types";
import {
	BOOLEAN,
	CASCADE,
	DB_TABLE,
	JSON_TEXT,
	TIMESTAMP_MS,
	timestamps,
} from "./columns";

export const users = sqliteTable(
	DB_TABLE.USERS,
	{
		id: text("id").primaryKey(),
		name: text("name").notNull(),
		email: text("email").notNull(),
		role: text("role", { enum: USER_ROLES })
			.notNull()
			.default(USER_ROLE.EDITOR),
		title: text("title"),
		bio: text("bio"),
		avatarUrl: text("avatar_url"),
		passwordHash: text("password_hash"),
		totpSecret: text("totp_secret"),
		totpEnabled: integer("totp_enabled", BOOLEAN).notNull().default(false),
		recoveryCodes: text("recovery_codes", JSON_TEXT).$type<string[]>(),
		failedAttempts: integer("failed_attempts").notNull().default(0),
		lockedUntil: integer("locked_until", TIMESTAMP_MS),
		lastLoginAt: integer("last_login_at", TIMESTAMP_MS),
		...timestamps,
	},
	(table): SQLiteTableExtraConfigValue[] => [
		uniqueIndex("users_email_unique").on(table.email),
	],
);

const userId = (): SQLiteColumn => users.id;

export const sessions = sqliteTable(
	DB_TABLE.SESSIONS,
	{
		id: text("id").primaryKey(),
		userId: text("user_id").notNull().references(userId, CASCADE),
		mfaPending: integer("mfa_pending", BOOLEAN).notNull().default(false),
		createdAt: integer("created_at", TIMESTAMP_MS).notNull(),
		lastSeenAt: integer("last_seen_at", TIMESTAMP_MS).notNull(),
		expiresAt: integer("expires_at", TIMESTAMP_MS).notNull(),
		userAgent: text("user_agent"),
	},
	(table): SQLiteTableExtraConfigValue[] => [
		index("sessions_user_idx").on(table.userId),
	],
);

export const passwordResets = sqliteTable(
	DB_TABLE.PASSWORD_RESETS,
	{
		id: text("id").primaryKey(),
		userId: text("user_id").notNull().references(userId, CASCADE),
		expiresAt: integer("expires_at", TIMESTAMP_MS).notNull(),
		usedAt: integer("used_at", TIMESTAMP_MS),
		createdAt: integer("created_at", TIMESTAMP_MS).notNull(),
	},
	(table): SQLiteTableExtraConfigValue[] => [
		index("password_resets_user_idx").on(table.userId),
	],
);
