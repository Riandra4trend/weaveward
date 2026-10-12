import { A, G, pipe, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { HTTP_METHOD } from "../lib/api-client.mjs";
import { report, STATUS } from "../lib/report.mjs";
import {
	AUTO_TTL,
	MANAGED_COMMENT,
	RECORD_TYPE,
	type TRecordType,
} from "./constants.mjs";
import {
	applyChange,
	readOrReport,
	type TZoneContext,
	zonePath,
} from "./context.mjs";
import { DNS_MESSAGE } from "./dns-messages.mjs";

export type TDnsRecord = {
	id: string;
	type: string;
	name: string;
	content: string;
	proxied?: boolean;
	priority?: number;
};

export type TDnsRecordInput = {
	type: TRecordType;
	name: string;
	content: string;
	ttl: number;
	proxied?: boolean;
	priority?: number;
	comment?: string;
};

export type TRecordQuery = {
	name: string;
	type?: TRecordType;
};

export type TTxtTarget = {
	label: string;
	name: string;
	content: string;
	owns: (text: string) => boolean;
};

const RECORDS_PATH = "/dns_records";
const RECORD_PATH_SEPARATOR = "/";
const NAME_FILTER = "name.exact";
const TYPE_FILTER = "type";
const PAGE_SIZE_FILTER = "per_page";
const PAGE_SIZE = "100";
const QUOTE = '"';
const CHUNK_BOUNDARY = /"\s*"/g;
const TRAILING_DOT = /\.$/;
const EMPTY = "";

export const txtText = (content: string): string =>
	S.replaceAll(S.replaceByRe(content, CHUNK_BOUNDARY, EMPTY), QUOTE, EMPTY);

export const hostKey = (content: string): string =>
	S.replaceByRe(S.toLowerCase(S.trim(content)), TRAILING_DOT, EMPTY);

export const listRecords = (
	context: TZoneContext,
	query: TRecordQuery,
): Promise<readonly TDnsRecord[] | null> =>
	readOrReport<readonly TDnsRecord[]>(
		context,
		{
			method: HTTP_METHOD.GET,
			path: zonePath(context, RECORDS_PATH),
			query: {
				[NAME_FILTER]: query.name,
				[PAGE_SIZE_FILTER]: PAGE_SIZE,
				...(G.isNullable(query.type) ? {} : { [TYPE_FILTER]: query.type }),
			},
		},
		DNS_MESSAGE.RECORDS_LABEL(query.name),
	);

export const createRecord = (
	context: TZoneContext,
	description: string,
	input: TDnsRecordInput,
): Promise<boolean> =>
	applyChange(context, description, {
		method: HTTP_METHOD.POST,
		path: zonePath(context, RECORDS_PATH),
		body: input,
	});

export const updateRecord = (
	context: TZoneContext,
	description: string,
	record: TDnsRecord,
	input: TDnsRecordInput,
): Promise<boolean> =>
	applyChange(context, description, {
		method: HTTP_METHOD.PATCH,
		path: zonePath(
			context,
			`${RECORDS_PATH}${RECORD_PATH_SEPARATOR}${record.id}`,
		),
		body: input,
	});

export const txtInput = (name: string, content: string): TDnsRecordInput => ({
	type: RECORD_TYPE.TXT,
	name,
	content,
	ttl: AUTO_TTL,
	comment: MANAGED_COMMENT,
});

export const ensureTxt = async (
	context: TZoneContext,
	target: TTxtTarget,
): Promise<void> => {
	const records = await listRecords(context, {
		name: target.name,
		type: RECORD_TYPE.TXT,
	});
	if (G.isNullable(records)) {
		return;
	}
	const owned = pipe(
		records,
		A.find((record: TDnsRecord): boolean =>
			target.owns(txtText(record.content)),
		),
		(record: TDnsRecord | null | undefined): TDnsRecord | undefined =>
			record ?? undefined,
	);
	const input = txtInput(target.name, target.content);
	if (G.isNullable(owned)) {
		await createRecord(
			context,
			DNS_MESSAGE.TXT_CREATE(target.label, target.name),
			input,
		);
		return;
	}
	await match(txtText(owned.content) === target.content)
		.with(
			true,
			async (): Promise<void> =>
				report(STATUS.OK, DNS_MESSAGE.TXT_OK(target.label)),
		)
		.with(false, async (): Promise<void> => {
			await updateRecord(
				context,
				DNS_MESSAGE.TXT_UPDATE(target.label, target.name),
				owned,
				input,
			);
		})
		.exhaustive();
};
