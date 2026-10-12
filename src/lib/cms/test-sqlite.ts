import { readFile } from "node:fs/promises";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { A } from "@mobily/ts-belt";
import type {
	TCmsAllResult,
	TCmsBinding,
	TCmsDatabase,
	TCmsRunResult,
	TCmsStatement,
} from "./store/types";

type TSqliteValue = string | number | Uint8Array | null;

const MIGRATION = "migrations/0002_cms.sql";
const IN_MEMORY = ":memory:";
const UTF8 = "utf8";

const toSqlite = (value: TCmsBinding): TSqliteValue =>
	value instanceof ArrayBuffer ? new Uint8Array(value) : value;

const sqliteStatement = (
	database: DatabaseSync,
	sql: string,
	values: readonly TSqliteValue[],
): TCmsStatement => ({
	bind: (...bindings: TCmsBinding[]): TCmsStatement =>
		sqliteStatement(database, sql, A.map(bindings, toSqlite)),
	run: async (): Promise<TCmsRunResult> => ({
		meta: { changes: Number(database.prepare(sql).run(...values).changes) },
	}),
	first: async <T>(): Promise<T | null> => {
		const row = database.prepare(sql).get(...values);
		return row ? (row as T) : null;
	},
	all: async <T>(): Promise<TCmsAllResult<T>> => ({
		results: database.prepare(sql).all(...values) as T[],
	}),
});

export const sqliteCmsDatabase = (database: DatabaseSync): TCmsDatabase => ({
	prepare: (sql: string): TCmsStatement => sqliteStatement(database, sql, []),
});

export const openMigratedDatabase = async (): Promise<DatabaseSync> => {
	const database = new DatabaseSync(IN_MEMORY);
	database.exec(await readFile(path.join(process.cwd(), MIGRATION), UTF8));
	return database;
};
