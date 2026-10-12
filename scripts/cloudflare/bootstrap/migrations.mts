import { match } from "ts-pattern";
import { heading, report, STATUS } from "../lib/report.mjs";
import {
	failureReason,
	runWrangler,
	succeeded,
	WRANGLER_OUTPUT,
} from "../lib/wrangler.mjs";
import { D1_STATE, type TD1State } from "./d1.mjs";
import { BOOTSTRAP_MESSAGE } from "./messages.mjs";
import type { TBootstrapContext } from "./options.mjs";

const LIST_ARGS: readonly string[] = [
	"d1",
	"migrations",
	"list",
	"LEADS_DB",
	"--remote",
];

const APPLY_ARGS: readonly string[] = [
	"d1",
	"migrations",
	"apply",
	"LEADS_DB",
	"--remote",
];

const listPending = async (context: TBootstrapContext): Promise<void> => {
	report(STATUS.INFO, BOOTSTRAP_MESSAGE.MIGRATIONS_LIST);
	const result = await runWrangler({
		args: LIST_ARGS,
		output: WRANGLER_OUTPUT.SHOW,
		accountId: context.accountId,
	});
	if (!succeeded(result)) {
		report(
			STATUS.WARN,
			BOOTSTRAP_MESSAGE.MIGRATIONS_LIST_FAILED(failureReason(result)),
		);
	}
	report(STATUS.PLAN, BOOTSTRAP_MESSAGE.MIGRATIONS_PLAN);
};

const applyPending = async (context: TBootstrapContext): Promise<void> => {
	const result = await runWrangler({
		args: APPLY_ARGS,
		output: WRANGLER_OUTPUT.SHOW,
		accountId: context.accountId,
	});
	match(succeeded(result))
		.with(true, (): void =>
			report(STATUS.OK, BOOTSTRAP_MESSAGE.MIGRATIONS_DONE),
		)
		.with(false, (): void =>
			report(
				STATUS.FAIL,
				BOOTSTRAP_MESSAGE.MIGRATIONS_FAILED(failureReason(result)),
			),
		)
		.exhaustive();
};

export const applyMigrations = async (
	context: TBootstrapContext,
	state: TD1State,
): Promise<void> => {
	heading(BOOTSTRAP_MESSAGE.SECTION_MIGRATIONS);
	await match(state)
		.with(
			D1_STATE.BLOCKED,
			async (): Promise<void> =>
				report(STATUS.WARN, BOOTSTRAP_MESSAGE.MIGRATIONS_BLOCKED),
		)
		.with(
			D1_STATE.PLANNED,
			async (): Promise<void> =>
				report(STATUS.PLAN, BOOTSTRAP_MESSAGE.MIGRATIONS_PLAN),
		)
		.with(
			D1_STATE.READY,
			(): Promise<void> =>
				context.apply ? applyPending(context) : listPending(context),
		)
		.exhaustive();
};
