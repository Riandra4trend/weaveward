import { A, G } from "@mobily/ts-belt";
import { resolveAccount } from "./bootstrap/auth.mjs";
import { ensureDatabase } from "./bootstrap/d1.mjs";
import { BOOTSTRAP_MESSAGE, BOOTSTRAP_USAGE } from "./bootstrap/messages.mjs";
import { applyMigrations } from "./bootstrap/migrations.mjs";
import {
	parseBootstrapOptions,
	type TBootstrapContext,
} from "./bootstrap/options.mjs";
import { resolveSecretSources } from "./bootstrap/secret-sources.mjs";
import type {
	TSecretSources,
	TSecretValue,
} from "./bootstrap/secret-types.mjs";
import { configureSecrets } from "./bootstrap/secrets.mjs";
import { readEnvFile } from "./lib/dotenv.mjs";
import { ENV_LOCAL_PATH } from "./lib/paths.mjs";
import {
	hasFailures,
	heading,
	plain,
	report,
	STATUS,
	statusCount,
} from "./lib/report.mjs";

const FIRST_ARGUMENT = 2;
const EXIT_FAILURE = 1;
const EXIT_SUCCESS = 0;
const BLANK_LINE = "";
const LIST_SEPARATOR = ", ";

const printUsage = (): void => {
	A.forEach(BOOTSTRAP_USAGE, plain);
};

const printSummary = (apply: boolean): void => {
	plain(BLANK_LINE);
	plain(
		BOOTSTRAP_MESSAGE.SUMMARY(
			statusCount(STATUS.PLAN),
			statusCount(STATUS.DONE),
			statusCount(STATUS.WARN),
			statusCount(STATUS.FAIL),
		),
	);
	plain(apply ? BOOTSTRAP_MESSAGE.MODE_APPLY : BOOTSTRAP_MESSAGE.MODE_PLAN);
};

const reviewSources = (sources: TSecretSources): boolean => {
	heading(BOOTSTRAP_MESSAGE.SECTION_SOURCES);
	A.forEach(sources.problems, (problem: string): void =>
		report(STATUS.FAIL, problem),
	);
	A.forEach(sources.warnings, (warning: string): void =>
		report(STATUS.WARN, warning),
	);
	A.forEach(sources.notes, (note: string): void => report(STATUS.INFO, note));
	if (A.isNotEmpty(sources.problems)) {
		report(STATUS.INFO, BOOTSTRAP_MESSAGE.SOURCES_STOP);
		return false;
	}
	report(
		STATUS.OK,
		BOOTSTRAP_MESSAGE.SOURCES_OK(
			A.join(
				A.map(sources.secrets, (secret: TSecretValue): string => secret.name),
				LIST_SEPARATOR,
			),
		),
	);
	return true;
};

const printNextSteps = (): void => {
	heading(BOOTSTRAP_MESSAGE.SECTION_NEXT);
	report(STATUS.INFO, BOOTSTRAP_MESSAGE.NEXT_BUILD);
	report(STATUS.INFO, BOOTSTRAP_MESSAGE.NEXT_DEPLOY);
	report(STATUS.INFO, BOOTSTRAP_MESSAGE.NEXT_BUNDLE);
};

const provision = async (
	context: TBootstrapContext,
	sources: TSecretSources,
): Promise<void> => {
	const state = await ensureDatabase(context);
	await applyMigrations(context, state);
	await configureSecrets(context, sources);
	printNextSteps();
};

const main = async (): Promise<number> => {
	const parsed = parseBootstrapOptions(process.argv.slice(FIRST_ARGUMENT));
	if (parsed.options.help) {
		printUsage();
		return EXIT_SUCCESS;
	}
	if (A.isNotEmpty(parsed.errors)) {
		A.forEach(parsed.errors, (error: string): void =>
			report(STATUS.FAIL, error),
		);
		plain(BLANK_LINE);
		printUsage();
		return EXIT_FAILURE;
	}
	const options = parsed.options;
	plain(BOOTSTRAP_MESSAGE.TITLE);
	plain(
		options.apply ? BOOTSTRAP_MESSAGE.MODE_APPLY : BOOTSTRAP_MESSAGE.MODE_PLAN,
	);
	const account = await resolveAccount();
	const sources = resolveSecretSources({
		file: await readEnvFile(ENV_LOCAL_PATH),
		environment: process.env,
	});
	if (G.isNotNullable(account) && reviewSources(sources)) {
		await provision(
			{
				apply: options.apply,
				overwriteSecrets: options.overwriteSecrets,
				accountId: account.id,
			},
			sources,
		);
	}
	printSummary(options.apply);
	return hasFailures() ? EXIT_FAILURE : EXIT_SUCCESS;
};

process.exitCode = await main();
