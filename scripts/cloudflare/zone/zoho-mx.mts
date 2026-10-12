import { A, pipe, S } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { report, STATUS } from "../lib/report.mjs";
import { inSequence } from "../lib/sequence.mjs";
import {
	AUTO_TTL,
	MANAGED_COMMENT,
	RECORD_TYPE,
	ZONE_NAME,
} from "./constants.mjs";
import type { TZoneContext } from "./context.mjs";
import { DNS_MESSAGE } from "./dns-messages.mjs";
import {
	createRecord,
	hostKey,
	type TDnsRecord,
	type TDnsRecordInput,
	updateRecord,
} from "./dns-records.mjs";
import { ensureSpf } from "./spf-dmarc.mjs";
import {
	EMAIL_ROUTING_MX_SUFFIX,
	type TMxTarget,
	type TZohoRegion,
	zohoMxTargets,
} from "./zoho-constants.mjs";

const UNKNOWN_PRIORITY = 0;

export const isEmailRoutingMx = (record: TDnsRecord): boolean =>
	S.endsWith(hostKey(record.content), EMAIL_ROUTING_MX_SUFFIX);

const mxInput = (target: TMxTarget): TDnsRecordInput => ({
	type: RECORD_TYPE.MX,
	name: ZONE_NAME,
	content: target.host,
	priority: target.priority,
	ttl: AUTO_TTL,
	comment: MANAGED_COMMENT,
});

const mxText = (target: TMxTarget): string =>
	`${target.host} ${DNS_MESSAGE.PRIORITY(target.priority)}`;

const ensureMxTarget = async (
	context: TZoneContext,
	records: readonly TDnsRecord[],
	target: TMxTarget,
): Promise<void> => {
	const existing = pipe(
		records,
		A.find(
			(record: TDnsRecord): boolean => hostKey(record.content) === target.host,
		),
		(record: TDnsRecord | null | undefined): TDnsRecord | undefined =>
			record ?? undefined,
	);
	await match(existing)
		.with(P.nullish, async (): Promise<void> => {
			await createRecord(
				context,
				DNS_MESSAGE.CREATE_RECORD(RECORD_TYPE.MX, ZONE_NAME, mxText(target)),
				mxInput(target),
			);
		})
		.when(
			(record: TDnsRecord): boolean => record.priority === target.priority,
			async (): Promise<void> =>
				report(
					STATUS.OK,
					DNS_MESSAGE.RECORD_OK(RECORD_TYPE.MX, ZONE_NAME, mxText(target)),
				),
		)
		.otherwise(async (record: TDnsRecord): Promise<void> => {
			await updateRecord(
				context,
				DNS_MESSAGE.UPDATE_RECORD(
					RECORD_TYPE.MX,
					ZONE_NAME,
					mxText({
						host: target.host,
						priority: record.priority ?? UNKNOWN_PRIORITY,
					}),
					mxText(target),
				),
				record,
				mxInput(target),
			);
		});
};

const warnForeignMx = (
	records: readonly TDnsRecord[],
	targets: readonly TMxTarget[],
): void => {
	pipe(
		records,
		A.filter(
			(record: TDnsRecord): boolean =>
				!A.some(
					targets,
					(target: TMxTarget): boolean =>
						target.host === hostKey(record.content),
				),
		),
		A.forEach((record: TDnsRecord): void => {
			report(
				STATUS.WARN,
				DNS_MESSAGE.MX_FOREIGN(
					record.content,
					record.priority ?? UNKNOWN_PRIORITY,
				),
			);
		}),
	);
};

export const ensureZohoMx = async (
	context: TZoneContext,
	records: readonly TDnsRecord[],
	region: TZohoRegion,
): Promise<void> => {
	const targets = zohoMxTargets(region);
	warnForeignMx(records, targets);
	await inSequence(
		targets,
		(target: TMxTarget): Promise<void> =>
			ensureMxTarget(context, records, target),
	);
	await ensureSpf(context, region);
};
