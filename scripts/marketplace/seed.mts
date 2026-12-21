import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";
import { A, O } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_LOCAL } from "../../src/lib/marketplace/constants/runtime";
import { openMigratedSqlite } from "../../src/lib/marketplace/database/local";
import {
	templatesManifestSchema,
	type TTemplatesManifest,
} from "../../src/lib/marketplace/schema/templates";
import type { TSeedProduct } from "../../src/lib/marketplace/seed/plan";
import { seedSql } from "../../src/lib/marketplace/seed/sql";
import { generatedContentSchema } from "../../src/lib/marketplace/seed/study-source";
import { seedPlan } from "../../src/lib/marketplace/seed/template-plan";
import {
	SEED_FLAG,
	SEED_MESSAGE,
	SEED_TARGET,
	type TSeedTarget,
} from "./messages.mjs";

type TSeedOptions = { target: TSeedTarget; reset: boolean };
type TCountRow = { source: string; status: string; total: number };

const FIRST_ARGUMENT = 2;
const EXIT_FAILURE = 1;
const UTF8 = "utf8";
const ROOT = process.cwd();
const GENERATED_CONTENT = path.join(ROOT, "src", "content", "generated.json");
const TEMPLATES_MANIFEST = path.join(
	ROOT,
	"src",
	"content",
	"marketplace",
	"templates.json",
);
const SEED_SQL_FILE = "marketplace-seed.sql";
const DATABASE_BINDING = "LEADS_DB";
const COUNT_SQL =
	"SELECT source, status, COUNT(*) AS total FROM mp_products GROUP BY source, status ORDER BY source, status";

const targetOf = (value: string | undefined): TSeedTarget =>
	match(value)
		.with(undefined, (): TSeedTarget => SEED_TARGET.LOCAL)
		.with(
			SEED_TARGET.LOCAL,
			SEED_TARGET.D1_LOCAL,
			SEED_TARGET.D1_REMOTE,
			(target): TSeedTarget => target,
		)
		.otherwise((unknown: string): never => {
			throw new Error(SEED_MESSAGE.UNKNOWN_TARGET(unknown));
		});

const flagValue = (args: readonly string[], flag: string): string | undefined =>
	O.toUndefined(
		O.flatMap(
			A.getIndexBy(args, (arg: string): boolean => arg === flag),
			(index: number): O.Option<string> => A.get(args, index + 1),
		),
	);

const parseOptions = (args: readonly string[]): TSeedOptions => ({
	target: targetOf(flagValue(args, SEED_FLAG.TARGET)),
	reset: A.includes(args, SEED_FLAG.RESET),
});

const exists = (file: string): Promise<boolean> =>
	access(file).then(
		(): boolean => true,
		(): boolean => false,
	);

const readTemplates = async (): Promise<TTemplatesManifest | null> => {
	if (!(await exists(TEMPLATES_MANIFEST))) {
		console.log(
			SEED_MESSAGE.NO_TEMPLATES(path.relative(ROOT, TEMPLATES_MANIFEST)),
		);
		return null;
	}
	const manifest = templatesManifestSchema.parse(
		JSON.parse(await readFile(TEMPLATES_MANIFEST, UTF8)),
	);
	console.log(SEED_MESSAGE.TEMPLATES(A.length(manifest.templates)));
	return manifest;
};

const buildPlan = async (): Promise<readonly TSeedProduct[]> => {
	const content = generatedContentSchema.parse(
		JSON.parse(await readFile(GENERATED_CONTENT, UTF8)),
	);
	return seedPlan(content, await readTemplates());
};

const dataDirectory = (): string =>
	process.env.MARKETPLACE_DATA_DIR ||
	path.join(ROOT, MARKETPLACE_LOCAL.DATA_FOLDER);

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
	const plan = await buildPlan();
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
	console.error(
		SEED_MESSAGE.FAILED(error instanceof Error ? error.message : String(error)),
	);
	process.exitCode = EXIT_FAILURE;
});
