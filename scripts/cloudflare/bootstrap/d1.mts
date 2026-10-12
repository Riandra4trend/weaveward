import { readFile, writeFile } from "node:fs/promises";
import { A, G, S } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { WRANGLER_CONFIG_PATH } from "../lib/paths.mjs";
import { heading, report, STATUS } from "../lib/report.mjs";
import {
	failureReason,
	parseJsonOutput,
	runWrangler,
	succeeded,
	WRANGLER_OUTPUT,
} from "../lib/wrangler.mjs";
import { BOOTSTRAP_MESSAGE } from "./messages.mjs";
import type { TBootstrapContext } from "./options.mjs";

export const D1_STATE = {
	READY: "ready",
	PLANNED: "planned",
	BLOCKED: "blocked",
} as const;

export type TD1State = (typeof D1_STATE)[keyof typeof D1_STATE];

type TD1Database = {
	uuid: string;
	name: string;
};

const DATABASE_NAME = "weaveward-leads";
const PLACEHOLDER_ID = "00000000-0000-0000-0000-000000000000";
const LOCATION_HINT = "apac";
const DATABASE_ID_PATTERN = /"database_id"\s*:\s*"([0-9a-fA-F-]{36})"/;
const ID_GROUP = 1;
const UTF8 = "utf8";
const LIST_ARGS: readonly string[] = ["d1", "list", "--json"];
const CREATE_ARGS: readonly string[] = [
	"d1",
	"create",
	DATABASE_NAME,
	"--location",
	LOCATION_HINT,
	"--update-config=false",
];

const listDatabases = async (
	context: TBootstrapContext,
): Promise<readonly TD1Database[] | null> => {
	const result = await runWrangler({
		args: LIST_ARGS,
		output: WRANGLER_OUTPUT.CAPTURE,
		accountId: context.accountId,
	});
	const parsed = parseJsonOutput(result.stdout);
	if (succeeded(result) && G.isArray(parsed)) {
		return parsed as readonly TD1Database[];
	}
	report(STATUS.FAIL, BOOTSTRAP_MESSAGE.D1_LIST_FAILED(failureReason(result)));
	return null;
};

const findDatabase = (databases: readonly TD1Database[]): string | undefined =>
	A.find(
		databases,
		(database: TD1Database): boolean => database.name === DATABASE_NAME,
	)?.uuid;

const createDatabase = async (
	context: TBootstrapContext,
): Promise<string | undefined> => {
	if (!context.apply) {
		report(STATUS.PLAN, BOOTSTRAP_MESSAGE.D1_CREATE);
		return undefined;
	}
	const result = await runWrangler({
		args: CREATE_ARGS,
		output: WRANGLER_OUTPUT.SHOW,
		accountId: context.accountId,
	});
	if (!succeeded(result)) {
		report(
			STATUS.FAIL,
			BOOTSTRAP_MESSAGE.D1_CREATE_FAILED(failureReason(result)),
		);
		return undefined;
	}
	report(STATUS.DONE, BOOTSTRAP_MESSAGE.D1_CREATE);
	const databases = await listDatabases(context);
	const id = G.isNullable(databases) ? undefined : findDatabase(databases);
	if (G.isNullable(id)) {
		report(STATUS.FAIL, BOOTSTRAP_MESSAGE.D1_ID_MISSING);
	}
	return id;
};

const configuredId = async (): Promise<string | undefined> => {
	const text = await readFile(WRANGLER_CONFIG_PATH, UTF8);
	return A.get(S.match(text, DATABASE_ID_PATTERN) ?? [], ID_GROUP) ?? undefined;
};

const writeConfiguredId = async (id: string): Promise<void> => {
	const text = await readFile(WRANGLER_CONFIG_PATH, UTF8);
	await writeFile(
		WRANGLER_CONFIG_PATH,
		S.replace(text, PLACEHOLDER_ID, id),
		UTF8,
	);
};

const syncConfig = async (
	context: TBootstrapContext,
	id: string,
): Promise<TD1State> =>
	match(await configuredId())
		.with(P.nullish, async (): Promise<TD1State> => {
			report(STATUS.FAIL, BOOTSTRAP_MESSAGE.CONFIG_UNREADABLE);
			return D1_STATE.BLOCKED;
		})
		.with(PLACEHOLDER_ID, async (): Promise<TD1State> => {
			if (!context.apply) {
				report(STATUS.PLAN, BOOTSTRAP_MESSAGE.CONFIG_WRITE(id));
				return D1_STATE.PLANNED;
			}
			await writeConfiguredId(id);
			report(STATUS.DONE, BOOTSTRAP_MESSAGE.CONFIG_WRITE(id));
			return D1_STATE.READY;
		})
		.when(
			(configured: string): boolean => configured === id,
			async (): Promise<TD1State> => {
				report(STATUS.OK, BOOTSTRAP_MESSAGE.CONFIG_OK);
				return D1_STATE.READY;
			},
		)
		.otherwise(async (configured: string): Promise<TD1State> => {
			report(STATUS.FAIL, BOOTSTRAP_MESSAGE.CONFIG_MISMATCH(configured, id));
			return D1_STATE.BLOCKED;
		});

export const ensureDatabase = async (
	context: TBootstrapContext,
): Promise<TD1State> => {
	heading(BOOTSTRAP_MESSAGE.SECTION_D1);
	const databases = await listDatabases(context);
	if (G.isNullable(databases)) {
		return D1_STATE.BLOCKED;
	}
	const existing = findDatabase(databases);
	if (G.isNotNullable(existing)) {
		report(STATUS.OK, BOOTSTRAP_MESSAGE.D1_EXISTS(existing));
		return syncConfig(context, existing);
	}
	const created = await createDatabase(context);
	if (G.isNotNullable(created)) {
		return syncConfig(context, created);
	}
	if (context.apply) {
		return D1_STATE.BLOCKED;
	}
	report(STATUS.PLAN, BOOTSTRAP_MESSAGE.CONFIG_WRITE_NEW);
	return D1_STATE.PLANNED;
};
