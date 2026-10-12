import { A, G, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { heading, report, STATUS } from "../lib/report.mjs";
import { inSequence } from "../lib/sequence.mjs";
import {
	failureReason,
	parseJsonOutput,
	runWrangler,
	succeeded,
	type TWranglerResult,
	WRANGLER_OUTPUT,
} from "../lib/wrangler.mjs";
import { BOOTSTRAP_MESSAGE } from "./messages.mjs";
import type { TBootstrapContext } from "./options.mjs";
import {
	SECRET_ORIGIN,
	type TSecretSources,
	type TSecretValue,
} from "./secret-types.mjs";

const SECRET_ACTION = {
	UPLOAD: "upload",
	REPLACE: "replace",
	KEEP: "keep",
	KEEP_GENERATED: "keep-generated",
} as const;

type TSecretAction = (typeof SECRET_ACTION)[keyof typeof SECRET_ACTION];

type TRemoteSecret = {
	name: string;
};

type TSecretPlan = {
	secret: TSecretValue;
	action: TSecretAction;
};

type TSecretState = {
	exists: boolean;
	generated: boolean;
	overwrite: boolean;
};

const LIST_ARGS: readonly string[] = ["secret", "list", "--format", "json"];
const PUT_COMMAND: readonly string[] = ["secret", "put"];
const WORKER_NOT_FOUND = "not found";

const isWorkerMissing = (result: TWranglerResult): boolean =>
	S.includes(
		S.toLowerCase(`${result.stderr}${result.stdout}`),
		WORKER_NOT_FOUND,
	);

const remoteSecretNames = async (
	context: TBootstrapContext,
): Promise<readonly string[]> => {
	const result = await runWrangler({
		args: LIST_ARGS,
		output: WRANGLER_OUTPUT.CAPTURE,
		accountId: context.accountId,
	});
	const parsed = parseJsonOutput(result.stdout);
	if (succeeded(result) && G.isArray(parsed)) {
		return A.map(
			parsed as readonly TRemoteSecret[],
			(secret: TRemoteSecret): string => secret.name,
		);
	}
	match(isWorkerMissing(result))
		.with(true, (): void =>
			report(STATUS.INFO, BOOTSTRAP_MESSAGE.WORKER_MISSING),
		)
		.with(false, (): void =>
			report(
				STATUS.WARN,
				BOOTSTRAP_MESSAGE.SECRETS_UNLISTED(failureReason(result)),
			),
		)
		.exhaustive();
	return [];
};

const actionFor = (
	secret: TSecretValue,
	remote: readonly string[],
	overwrite: boolean,
): TSecretAction => {
	const state: TSecretState = {
		exists: A.includes(remote, secret.name),
		generated: secret.origin === SECRET_ORIGIN.GENERATED,
		overwrite,
	};
	return match(state)
		.with({ exists: false }, (): TSecretAction => SECRET_ACTION.UPLOAD)
		.with(
			{ generated: true },
			(): TSecretAction => SECRET_ACTION.KEEP_GENERATED,
		)
		.with({ overwrite: true }, (): TSecretAction => SECRET_ACTION.REPLACE)
		.otherwise((): TSecretAction => SECRET_ACTION.KEEP);
};

const upload = async (
	context: TBootstrapContext,
	plan: TSecretPlan,
	description: string,
): Promise<void> => {
	if (!context.apply) {
		report(STATUS.PLAN, description);
		return;
	}
	const result = await runWrangler({
		args: [...PUT_COMMAND, plan.secret.name],
		output: WRANGLER_OUTPUT.CAPTURE,
		input: plan.secret.value,
		accountId: context.accountId,
	});
	match(succeeded(result))
		.with(true, (): void => report(STATUS.DONE, description))
		.with(false, (): void =>
			report(
				STATUS.FAIL,
				BOOTSTRAP_MESSAGE.SECRET_FAILED(
					plan.secret.name,
					failureReason(result),
				),
			),
		)
		.exhaustive();
};

const handleSecret = (
	context: TBootstrapContext,
	plan: TSecretPlan,
): Promise<void> =>
	match(plan.action)
		.with(
			SECRET_ACTION.UPLOAD,
			(): Promise<void> =>
				upload(
					context,
					plan,
					BOOTSTRAP_MESSAGE.SECRET_UPLOAD(plan.secret.name, plan.secret.origin),
				),
		)
		.with(
			SECRET_ACTION.REPLACE,
			(): Promise<void> =>
				upload(
					context,
					plan,
					BOOTSTRAP_MESSAGE.SECRET_REPLACE(
						plan.secret.name,
						plan.secret.origin,
					),
				),
		)
		.with(
			SECRET_ACTION.KEEP,
			async (): Promise<void> =>
				report(STATUS.OK, BOOTSTRAP_MESSAGE.SECRET_KEEP(plan.secret.name)),
		)
		.with(
			SECRET_ACTION.KEEP_GENERATED,
			async (): Promise<void> =>
				report(
					STATUS.OK,
					BOOTSTRAP_MESSAGE.SECRET_KEEP_GENERATED(plan.secret.name),
				),
		)
		.exhaustive();

export const configureSecrets = async (
	context: TBootstrapContext,
	sources: TSecretSources,
): Promise<void> => {
	heading(BOOTSTRAP_MESSAGE.SECTION_SECRETS);
	const remote = await remoteSecretNames(context);
	const plans = A.map(
		sources.secrets,
		(secret: TSecretValue): TSecretPlan => ({
			secret,
			action: actionFor(secret, remote, context.overwriteSecrets),
		}),
	);
	await inSequence(
		plans,
		(plan: TSecretPlan): Promise<void> => handleSecret(context, plan),
	);
};
