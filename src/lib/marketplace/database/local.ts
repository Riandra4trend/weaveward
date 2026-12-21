import { mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";
import { A, pipe, S } from "@mobily/ts-belt";
import { MARKETPLACE_LOCAL } from "../constants";

type TAppliedMigration = { name: string };

const UTF8 = "utf8";
const IN_MEMORY = ":memory:";

const SQL = {
	FOREIGN_KEYS: "PRAGMA foreign_keys = ON",
	CREATE_LEDGER: `CREATE TABLE IF NOT EXISTS ${MARKETPLACE_LOCAL.MIGRATION_TABLE} (name TEXT PRIMARY KEY, applied_at INTEGER NOT NULL)`,
	APPLIED: `SELECT name FROM ${MARKETPLACE_LOCAL.MIGRATION_TABLE}`,
	RECORD: `INSERT INTO ${MARKETPLACE_LOCAL.MIGRATION_TABLE} (name, applied_at) VALUES (?, ?)`,
	BEGIN: "BEGIN IMMEDIATE",
	COMMIT: "COMMIT",
	ROLLBACK: "ROLLBACK",
} as const;

export const migrationDirectory = (root: string): string =>
	path.join(root, MARKETPLACE_LOCAL.MIGRATIONS_FOLDER);

const migrationFiles = async (directory: string): Promise<readonly string[]> =>
	pipe(
		await readdir(directory),
		A.filter((name: string): boolean =>
			S.endsWith(name, MARKETPLACE_LOCAL.MIGRATION_EXTENSION),
		),
		A.sort((left: string, right: string): number => left.localeCompare(right)),
	);

const appliedMigrations = (database: DatabaseSync): readonly string[] =>
	A.map(
		database.prepare(SQL.APPLIED).all() as TAppliedMigration[],
		(row: TAppliedMigration): string => row.name,
	);

const applyMigration = (
	database: DatabaseSync,
	name: string,
	sql: string,
	now: number,
): void => {
	database.exec(SQL.BEGIN);
	try {
		database.exec(sql);
		database.prepare(SQL.RECORD).run(name, now);
		database.exec(SQL.COMMIT);
	} catch (error) {
		database.exec(SQL.ROLLBACK);
		throw error;
	}
};

export const applyMigrations = async (
	database: DatabaseSync,
	directory: string,
	now: number,
): Promise<readonly string[]> => {
	database.exec(SQL.FOREIGN_KEYS);
	database.exec(SQL.CREATE_LEDGER);
	const applied = appliedMigrations(database);
	const pending = A.reject(await migrationFiles(directory), (name: string) =>
		A.includes(applied, name),
	);
	for (const name of pending) {
		const sql = await readFile(path.join(directory, name), UTF8);
		applyMigration(database, name, sql, now);
	}
	return pending;
};

const openSqlite = async (location: string): Promise<DatabaseSync> => {
	const sqlite = await import("node:sqlite");
	return new sqlite.DatabaseSync(location);
};

export const openMigratedSqlite = async (
	dataDirectory: string,
	root: string,
	now: number,
): Promise<DatabaseSync> => {
	await mkdir(dataDirectory, { recursive: true });
	const database = await openSqlite(
		path.join(dataDirectory, MARKETPLACE_LOCAL.DATABASE_FILE),
	);
	await applyMigrations(database, migrationDirectory(root), now);
	return database;
};

export const openMemorySqlite = async (
	root: string,
	now: number,
): Promise<DatabaseSync> => {
	const database = await openSqlite(IN_MEMORY);
	await applyMigrations(database, migrationDirectory(root), now);
	return database;
};
