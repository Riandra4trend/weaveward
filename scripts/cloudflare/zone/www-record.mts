import { A, G, pipe } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { report, STATUS } from "../lib/report.mjs";
import {
	AUTO_TTL,
	MANAGED_COMMENT,
	PLACEHOLDER_IPV6,
	RECORD_TYPE,
	WWW_HOSTNAME,
} from "./constants.mjs";
import type { TZoneContext } from "./context.mjs";
import { DNS_MESSAGE } from "./dns-messages.mjs";
import {
	createRecord,
	hostKey,
	listRecords,
	type TDnsRecord,
	type TDnsRecordInput,
	updateRecord,
} from "./dns-records.mjs";

const PLACEHOLDER_RECORD: TDnsRecordInput = {
	type: RECORD_TYPE.AAAA,
	name: WWW_HOSTNAME,
	content: PLACEHOLDER_IPV6,
	ttl: AUTO_TTL,
	proxied: true,
	comment: MANAGED_COMMENT,
};

const PLACEHOLDER_TEXT = `${PLACEHOLDER_IPV6} ${DNS_MESSAGE.PROXIED}`;

const isType = (record: TDnsRecord, type: string): boolean =>
	record.type === type;

const isPlaceholder = (record: TDnsRecord): boolean =>
	hostKey(record.content) === PLACEHOLDER_IPV6 && record.proxied === true;

const describe = (record: TDnsRecord): string =>
	`${record.content} ${record.proxied === true ? DNS_MESSAGE.PROXIED : DNS_MESSAGE.DNS_ONLY}`;

const warnUnproxiedA = (records: readonly TDnsRecord[]): void => {
	pipe(
		records,
		A.filter(
			(record: TDnsRecord): boolean =>
				isType(record, RECORD_TYPE.A) && record.proxied !== true,
		),
		A.forEach((record: TDnsRecord): void => {
			report(STATUS.WARN, DNS_MESSAGE.WWW_UNPROXIED_A(record.content));
		}),
	);
};

const ensurePlaceholder = async (
	context: TZoneContext,
	existing: TDnsRecord | undefined,
): Promise<void> => {
	if (G.isNullable(existing)) {
		await createRecord(
			context,
			DNS_MESSAGE.CREATE_RECORD(
				RECORD_TYPE.AAAA,
				WWW_HOSTNAME,
				PLACEHOLDER_TEXT,
			),
			PLACEHOLDER_RECORD,
		);
		return;
	}
	await match(isPlaceholder(existing))
		.with(
			true,
			async (): Promise<void> =>
				report(
					STATUS.OK,
					DNS_MESSAGE.RECORD_OK(
						RECORD_TYPE.AAAA,
						WWW_HOSTNAME,
						PLACEHOLDER_TEXT,
					),
				),
		)
		.with(false, async (): Promise<void> => {
			await updateRecord(
				context,
				DNS_MESSAGE.UPDATE_RECORD(
					RECORD_TYPE.AAAA,
					WWW_HOSTNAME,
					describe(existing),
					PLACEHOLDER_TEXT,
				),
				existing,
				PLACEHOLDER_RECORD,
			);
		})
		.exhaustive();
};

export const configureWwwRecord = async (
	context: TZoneContext,
): Promise<void> => {
	const records = await listRecords(context, { name: WWW_HOSTNAME });
	if (G.isNullable(records)) {
		return;
	}
	const alias = A.find(records, (record: TDnsRecord): boolean =>
		isType(record, RECORD_TYPE.CNAME),
	);
	if (G.isNotNullable(alias)) {
		match(alias.proxied === true)
			.with(true, (): void =>
				report(STATUS.INFO, DNS_MESSAGE.WWW_CNAME_PROXIED(alias.content)),
			)
			.with(false, (): void =>
				report(STATUS.WARN, DNS_MESSAGE.WWW_CNAME_DNS_ONLY(alias.content)),
			)
			.exhaustive();
		return;
	}
	warnUnproxiedA(records);
	const existing = pipe(
		records,
		A.find((record: TDnsRecord): boolean => isType(record, RECORD_TYPE.AAAA)),
		(record: TDnsRecord | null | undefined): TDnsRecord | undefined =>
			record ?? undefined,
	);
	await ensurePlaceholder(context, existing);
};
