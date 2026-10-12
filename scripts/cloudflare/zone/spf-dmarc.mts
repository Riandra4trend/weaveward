import { A, G, pipe, S } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { report, STATUS } from "../lib/report.mjs";
import { RECORD_TYPE, ZONE_NAME } from "./constants.mjs";
import type { TZoneContext } from "./context.mjs";
import { DNS_MESSAGE } from "./dns-messages.mjs";
import {
	createRecord,
	listRecords,
	type TDnsRecord,
	txtInput,
	txtText,
	updateRecord,
} from "./dns-records.mjs";
import {
	DMARC_HOSTNAME,
	DMARC_RECORD,
	DMARC_VERSION,
	SPF_ALL_MECHANISM,
	SPF_SOFT_FAIL,
	SPF_VERSION,
	type TZohoRegion,
	zohoSpfInclude,
} from "./zoho-constants.mjs";

const WHITESPACE = /\s+/;
const SPACE = " ";
const NO_RECORDS = 0;
const SINGLE_RECORD = 1;

const terms = (record: string): readonly string[] =>
	A.filterMap(
		S.splitByRe(S.trim(record), WHITESPACE),
		(term: string | null | undefined): string | undefined =>
			G.isString(term) && !S.isEmpty(term) ? term : undefined,
	);

const startsWithIgnoringCase = (text: string, prefix: string): boolean =>
	S.startsWith(S.toLowerCase(text), S.toLowerCase(prefix));

export const mergeSpf = (record: string, include: string): string => {
	const current = terms(record);
	if (
		A.some(
			current,
			(term: string): boolean => S.toLowerCase(term) === S.toLowerCase(include),
		)
	) {
		return record;
	}
	const allIndex = A.getIndexBy(current, (term: string): boolean =>
		SPF_ALL_MECHANISM.test(term),
	);
	const merged = G.isNullable(allIndex)
		? A.append(current, include)
		: A.insertAt(current, allIndex, include);
	return A.join(merged, SPACE);
};

const spfRecords = (records: readonly TDnsRecord[]): readonly TDnsRecord[] =>
	A.filter(records, (record: TDnsRecord): boolean =>
		startsWithIgnoringCase(txtText(record.content), SPF_VERSION),
	);

const newSpf = (include: string): string =>
	A.join([SPF_VERSION, include, SPF_SOFT_FAIL], SPACE);

const ensureSpfRecord = async (
	context: TZoneContext,
	record: TDnsRecord,
	include: string,
): Promise<void> => {
	const current = txtText(record.content);
	const merged = mergeSpf(current, include);
	await match(merged === current)
		.with(
			true,
			async (): Promise<void> => report(STATUS.OK, DNS_MESSAGE.SPF_OK(current)),
		)
		.with(false, async (): Promise<void> => {
			await updateRecord(
				context,
				DNS_MESSAGE.SPF_MERGE(current, merged),
				record,
				txtInput(ZONE_NAME, merged),
			);
		})
		.exhaustive();
};

export const ensureSpf = async (
	context: TZoneContext,
	region: TZohoRegion,
): Promise<void> => {
	const records = await listRecords(context, {
		name: ZONE_NAME,
		type: RECORD_TYPE.TXT,
	});
	if (G.isNullable(records)) {
		return;
	}
	const include = zohoSpfInclude(region);
	const existing = spfRecords(records);
	await match(A.length(existing))
		.with(NO_RECORDS, async (): Promise<void> => {
			await createRecord(
				context,
				DNS_MESSAGE.SPF_CREATE(newSpf(include)),
				txtInput(ZONE_NAME, newSpf(include)),
			);
		})
		.with(SINGLE_RECORD, async (): Promise<void> => {
			const record = A.head(existing);
			if (G.isNotNullable(record)) {
				await ensureSpfRecord(context, record, include);
			}
		})
		.otherwise(
			async (): Promise<void> => report(STATUS.FAIL, DNS_MESSAGE.SPF_MULTIPLE),
		);
};

export const ensureDmarc = async (context: TZoneContext): Promise<void> => {
	const records = await listRecords(context, {
		name: DMARC_HOSTNAME,
		type: RECORD_TYPE.TXT,
	});
	if (G.isNullable(records)) {
		return;
	}
	const existing = pipe(
		records,
		A.find((record: TDnsRecord): boolean =>
			startsWithIgnoringCase(txtText(record.content), DMARC_VERSION),
		),
		(record: TDnsRecord | null | undefined): TDnsRecord | undefined =>
			record ?? undefined,
	);
	await match(existing)
		.with(P.nullish, async (): Promise<void> => {
			await createRecord(
				context,
				DNS_MESSAGE.CREATE_RECORD(
					RECORD_TYPE.TXT,
					DMARC_HOSTNAME,
					DMARC_RECORD,
				),
				txtInput(DMARC_HOSTNAME, DMARC_RECORD),
			);
		})
		.otherwise(
			async (record: TDnsRecord): Promise<void> =>
				report(STATUS.OK, DNS_MESSAGE.DMARC_EXISTS(txtText(record.content))),
		);
};
