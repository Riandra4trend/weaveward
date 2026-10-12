import { A, G } from "@mobily/ts-belt";
import { createCloudflareClient } from "./lib/api-client.mjs";
import {
	hasFailures,
	heading,
	plain,
	report,
	STATUS,
	statusCount,
} from "./lib/report.mjs";
import { configureBots } from "./zone/bots.mjs";
import type { TZoneContext } from "./zone/context.mjs";
import { DNS_MESSAGE } from "./zone/dns-messages.mjs";
import { configureMail } from "./zone/mail-records.mjs";
import { ZONE_MESSAGE, ZONE_USAGE } from "./zone/messages.mjs";
import {
	parseZoneOptions,
	readZoneEnvironment,
	type TZoneOptions,
} from "./zone/options.mjs";
import { configureWwwRedirect } from "./zone/redirect-rule.mjs";
import { configureSettings } from "./zone/settings.mjs";
import { configureWwwRecord } from "./zone/www-record.mjs";
import { resolveZone } from "./zone/zone.mjs";

const FIRST_ARGUMENT = 2;
const EXIT_FAILURE = 1;
const EXIT_SUCCESS = 0;
const BLANK_LINE = "";

const printUsage = (): void => {
	A.forEach(ZONE_USAGE, plain);
};

const printSummary = (apply: boolean): void => {
	plain(BLANK_LINE);
	plain(
		ZONE_MESSAGE.SUMMARY(
			statusCount(STATUS.PLAN),
			statusCount(STATUS.DONE),
			statusCount(STATUS.WARN),
			statusCount(STATUS.FAIL),
		),
	);
	plain(apply ? ZONE_MESSAGE.MODE_APPLY : ZONE_MESSAGE.MODE_PLAN);
};

const configureZone = async (
	context: TZoneContext,
	options: TZoneOptions,
): Promise<void> => {
	await configureSettings(context);
	await configureBots(context);
	heading(DNS_MESSAGE.SECTION_WWW);
	await configureWwwRecord(context);
	await configureWwwRedirect(context);
	await configureMail(context, options);
};

const main = async (): Promise<number> => {
	const parsed = parseZoneOptions(process.argv.slice(FIRST_ARGUMENT));
	if (parsed.options.help) {
		printUsage();
		return EXIT_SUCCESS;
	}
	const { environment, missing } = readZoneEnvironment();
	const problems = [
		...parsed.errors,
		...A.map(missing, ZONE_MESSAGE.MISSING_VARIABLE),
	];
	if (A.isNotEmpty(problems) || G.isNullable(environment)) {
		A.forEach(problems, (problem: string): void =>
			report(STATUS.FAIL, problem),
		);
		plain(BLANK_LINE);
		printUsage();
		return EXIT_FAILURE;
	}
	const options = parsed.options;
	plain(ZONE_MESSAGE.TITLE);
	plain(options.apply ? ZONE_MESSAGE.MODE_APPLY : ZONE_MESSAGE.MODE_PLAN);
	const client = createCloudflareClient(environment.token);
	const zone = await resolveZone({
		client,
		accountId: environment.accountId,
		apply: options.apply,
		createZone: options.createZone,
	});
	if (G.isNotNullable(zone)) {
		await configureZone(
			{ client, zoneId: zone.id, apply: options.apply },
			options,
		);
	}
	printSummary(options.apply);
	return hasFailures() ? EXIT_FAILURE : EXIT_SUCCESS;
};

process.exitCode = await main();
