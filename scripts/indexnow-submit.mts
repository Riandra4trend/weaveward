import { A, G } from "@mobily/ts-belt";
import { INDEXNOW } from "../src/shared/indexnow";
import {
	detail,
	hasFailures,
	heading,
	plain,
	report,
	STATUS,
} from "./cloudflare/lib/report.mjs";
import { INDEXNOW_MESSAGE, INDEXNOW_USAGE } from "./indexnow/messages.mjs";
import {
	parseIndexNowOptions,
	type TIndexNowOptions,
} from "./indexnow/options.mjs";
import {
	fetchSitemapLocations,
	sitemapUrl,
	splitByHost,
} from "./indexnow/sitemap.mjs";
import {
	INDEXNOW_HOST,
	indexNowBatches,
	isAccepted,
	keyLocation,
	statusMeaning,
	submitBatch,
} from "./indexnow/submit.mjs";

const FIRST_ARGUMENT = 2;
const FIRST_BATCH = 1;
const EXIT_FAILURE = 1;
const EXIT_SUCCESS = 0;
const BLANK_LINE = "";

const reasonOf = (error: unknown): string =>
	error instanceof Error ? error.message : String(error);

const readUrls = async (
	options: TIndexNowOptions,
): Promise<readonly string[] | undefined> => {
	heading(INDEXNOW_MESSAGE.SECTION_SITEMAP);
	const source = sitemapUrl(options.baseUrl);
	try {
		const split = splitByHost(
			await fetchSitemapLocations(options.baseUrl),
			INDEXNOW_HOST,
		);
		report(
			STATUS.OK,
			INDEXNOW_MESSAGE.SITEMAP_READ(source, A.length(split.accepted)),
		);
		if (A.isNotEmpty(split.skipped)) {
			report(
				STATUS.WARN,
				INDEXNOW_MESSAGE.SKIPPED_HOSTS(A.length(split.skipped), INDEXNOW_HOST),
			);
		}
		return split.accepted;
	} catch (error) {
		report(
			STATUS.FAIL,
			INDEXNOW_MESSAGE.SITEMAP_FAILED(source, reasonOf(error)),
		);
		return undefined;
	}
};

const planBatch = (index: number, urls: readonly string[]): void => {
	report(STATUS.PLAN, INDEXNOW_MESSAGE.BATCH_PLAN(index, A.length(urls)));
	const sample = A.head(urls);
	if (G.isNotNullable(sample)) {
		detail(INDEXNOW_MESSAGE.BATCH_SAMPLE(sample));
	}
};

const sendBatch = async (
	index: number,
	urls: readonly string[],
): Promise<void> => {
	try {
		const status = await submitBatch(urls);
		report(
			isAccepted(status) ? STATUS.DONE : STATUS.FAIL,
			INDEXNOW_MESSAGE.BATCH_RESULT(index, status, statusMeaning(status)),
		);
	} catch (error) {
		report(STATUS.FAIL, INDEXNOW_MESSAGE.BATCH_FAILED(index, reasonOf(error)));
	}
};

const submit = async (
	options: TIndexNowOptions,
	urls: readonly string[],
): Promise<void> => {
	heading(INDEXNOW_MESSAGE.SECTION_SUBMISSION);
	report(
		STATUS.INFO,
		INDEXNOW_MESSAGE.KEY(INDEXNOW_HOST, INDEXNOW.KEY, keyLocation()),
	);
	await A.reduceWithIndex(
		indexNowBatches(urls),
		Promise.resolve(),
		(
			previous: Promise<void>,
			batch: readonly string[],
			offset: number,
		): Promise<void> =>
			previous.then((): Promise<void> | void =>
				options.apply
					? sendBatch(offset + FIRST_BATCH, batch)
					: planBatch(offset + FIRST_BATCH, batch),
			),
	);
};

const main = async (): Promise<number> => {
	const parsed = parseIndexNowOptions(process.argv.slice(FIRST_ARGUMENT));
	if (parsed.options.help || A.isNotEmpty(parsed.errors)) {
		A.forEach(parsed.errors, (problem: string): void =>
			report(STATUS.FAIL, problem),
		);
		A.forEach(INDEXNOW_USAGE, plain);
		return A.isEmpty(parsed.errors) ? EXIT_SUCCESS : EXIT_FAILURE;
	}
	const options = parsed.options;
	plain(INDEXNOW_MESSAGE.TITLE);
	plain(
		options.apply ? INDEXNOW_MESSAGE.MODE_APPLY : INDEXNOW_MESSAGE.MODE_PLAN,
	);
	const urls = await readUrls(options);
	if (G.isNullable(urls)) {
		return EXIT_FAILURE;
	}
	if (A.isEmpty(urls)) {
		report(STATUS.FAIL, INDEXNOW_MESSAGE.SITEMAP_EMPTY);
		return EXIT_FAILURE;
	}
	await submit(options, urls);
	plain(BLANK_LINE);
	return hasFailures() ? EXIT_FAILURE : EXIT_SUCCESS;
};

process.exitCode = await main();
