import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";
import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_LOCAL } from "../../src/lib/marketplace/constants/runtime";
import { openMigratedSqlite } from "../../src/lib/marketplace/database/local";
import { seedSql } from "../../src/lib/marketplace/seed/sql";
import {
	DATABASE_BINDING,
	dataDirectory,
	EXIT_FAILURE,
	errorText,
	FIRST_ARGUMENT,
	flagValue,
	ROOT,
	targetOf,
	UTF8,
} from "./cli.mjs";
import {
	SEED_FLAG,
	SEED_MESSAGE,
	SEED_TARGET,
	type TSeedTarget,
} from "./messages.mjs";
import { buildSeedPlan, readTemplates } from "./seed-source.mjs";

type TSeedOptions = { target: TSeedTarget; reset: boolean };
type TCountRow = { source: string; status: string; total: number };

const SEED_SQL_FILE = "marketplace-seed.sql";
const COUNT_SQL =
	"SELECT source, status, COUNT(*) AS total FROM mp_products GROUP BY source, status ORDER BY source, status";

const parseOptions = (args: readonly string[]): TSeedOptions => ({
	target: targetOf(flagValue(args, SEED_FLAG.TARGET)),
	reset: A.includes(args, SEED_FLAG.RESET),
});

const printCounts = (database: DatabaseSync): void => {
	const rows = database.prepare(COUNT_SQL).all() as TCountRow[];
	console.log(SEED_MESSAGE.COUNT_HEADING);
	for (const row of rows) {
		console.log(SEED_MESSAGE.COUNT(row.source, row.status, row.total));
	}
	console.log(
		SEED_MESSAGE.TOTAL(
			A.reduce(
				rows,
				0,
				(sum: number, row: TCountRow): number => sum + row.total,
			),
		),
	);
};

const seedLocal = async (sql: string): Promise<void> => {
	const directory = dataDirectory();
	const database = await openMigratedSqlite(directory, ROOT, Date.now());
	console.log(
		SEED_MESSAGE.LOCAL_DATABASE(
			path.join(directory, MARKETPLACE_LOCAL.DATABASE_FILE),
		),
	);
	database.exec(sql);
	printCounts(database);
	database.close();
};

const seedD1 = async (sql: string, remote: boolean): Promise<void> => {
	const directory = dataDirectory();
	await mkdir(directory, { recursive: true });
	const file = path.join(directory, SEED_SQL_FILE);
	await writeFile(file, sql, UTF8);
	console.log(SEED_MESSAGE.SQL_WRITTEN(path.relative(ROOT, file)));
	const result = spawnSync(
		"npx",
		[
			"wrangler",
			"d1",
			"execute",
			DATABASE_BINDING,
			remote ? "--remote" : "--local",
			"--file",
			file,
		],
		{ stdio: "inherit", shell: true },
	);
	if (result.status !== 0) {
		throw new Error(SEED_MESSAGE.WRANGLER_FAILED(result.status));
	}
};

const run = async (): Promise<void> => {
	const args = A.sliceToEnd(process.argv, FIRST_ARGUMENT);
	if (A.includes(args, SEED_FLAG.HELP)) {
		console.log(SEED_MESSAGE.USAGE);
		return;
	}
	const options = parseOptions(args);
	const plan = await buildSeedPlan(await readTemplates());
	console.log(SEED_MESSAGE.PLAN(A.length(plan), options.reset));
	const sql = seedSql(plan, {
		now: Date.now(),
		reset: options.reset,
		newId: randomUUID,
	});
	await match(options.target)
		.with(SEED_TARGET.LOCAL, (): Promise<void> => seedLocal(sql))
		.with(SEED_TARGET.D1_LOCAL, (): Promise<void> => seedD1(sql, false))
		.with(SEED_TARGET.D1_REMOTE, (): Promise<void> => seedD1(sql, true))
		.exhaustive();
};

run().catch((error: unknown): void => {
	console.error(SEED_MESSAGE.FAILED(errorText(error)));
	process.exitCode = EXIT_FAILURE;
});
