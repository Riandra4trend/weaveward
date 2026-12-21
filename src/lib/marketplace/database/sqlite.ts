import type { DatabaseSync } from "node:sqlite";
import { A } from "@mobily/ts-belt";
import type {
	TMarketplaceAllResult,
	TMarketplaceBinding,
	TMarketplaceDatabase,
	TMarketplaceRunResult,
	TMarketplaceStatement,
} from "./types";

type TSqliteValue = string | number | Uint8Array | null;

const TRANSACTION = {
	BEGIN: "BEGIN IMMEDIATE",
	COMMIT: "COMMIT",
	ROLLBACK: "ROLLBACK",
} as const;

const toSqlite = (value: TMarketplaceBinding): TSqliteValue =>
	value instanceof ArrayBuffer ? new Uint8Array(value) : value;

const sqliteStatement = (
	database: DatabaseSync,
	sql: string,
	values: readonly TSqliteValue[],
): TMarketplaceStatement => ({
	bind: (...bindings: TMarketplaceBinding[]): TMarketplaceStatement =>
		sqliteStatement(database, sql, A.map(bindings, toSqlite)),
	run: async (): Promise<TMarketplaceRunResult> => ({
		meta: { changes: Number(database.prepare(sql).run(...values).changes) },
	}),
	first: async <T>(): Promise<T | null> => {
		const row = database.prepare(sql).get(...values);
		return row ? (row as T) : null;
	},
	all: async <T>(): Promise<TMarketplaceAllResult<T>> => ({
		results: database.prepare(sql).all(...values) as T[],
	}),
});

const runInTransaction = async (
	database: DatabaseSync,
	statements: TMarketplaceStatement[],
): Promise<TMarketplaceRunResult[]> => {
	database.exec(TRANSACTION.BEGIN);
	try {
		const results: TMarketplaceRunResult[] = [];
		for (const statement of statements) {
			results.push(await statement.run());
		}
		database.exec(TRANSACTION.COMMIT);
		return results;
	} catch (error) {
		database.exec(TRANSACTION.ROLLBACK);
		throw error;
	}
};

export const sqliteMarketplaceDatabase = (
	database: DatabaseSync,
): TMarketplaceDatabase => ({
	prepare: (sql: string): TMarketplaceStatement =>
		sqliteStatement(database, sql, []),
	batch: (
		statements: TMarketplaceStatement[],
	): Promise<TMarketplaceRunResult[]> => runInTransaction(database, statements),
});
