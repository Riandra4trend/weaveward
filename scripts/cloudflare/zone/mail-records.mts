import { A, G, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { heading, report, STATUS } from "../lib/report.mjs";
import { RECORD_TYPE, ZONE_NAME } from "./constants.mjs";
import type { TZoneContext } from "./context.mjs";
import { DNS_MESSAGE } from "./dns-messages.mjs";
import { ensureTxt, listRecords, type TDnsRecord } from "./dns-records.mjs";
import type { TDkimInput, TZoneOptions } from "./options.mjs";
import { ensureDmarc } from "./spf-dmarc.mjs";
import {
	dkimHostname,
	type TZohoRegion,
	ZOHO_VERIFICATION_PREFIX,
} from "./zoho-constants.mjs";
import { ensureZohoMx, isEmailRoutingMx } from "./zoho-mx.mjs";

const LIST_SEPARATOR = ", ";

const ensureVerification = (
	context: TZoneContext,
	value: string,
): Promise<void> =>
	ensureTxt(context, {
		label: DNS_MESSAGE.VERIFY_LABEL,
		name: ZONE_NAME,
		content: value,
		owns: (text: string): boolean =>
			S.startsWith(text, ZOHO_VERIFICATION_PREFIX),
	});

const ensureDkim = (context: TZoneContext, dkim: TDkimInput): Promise<void> =>
	ensureTxt(context, {
		label: DNS_MESSAGE.DKIM_LABEL(dkim.selector),
		name: dkimHostname(dkim.selector),
		content: dkim.value,
		owns: (): boolean => true,
	});

const hasZohoOptions = (options: TZoneOptions): boolean =>
	G.isNotNullable(options.zohoRegion) ||
	G.isNotNullable(options.zohoVerification) ||
	G.isNotNullable(options.dkim);

const reportEmailRouting = (routing: readonly TDnsRecord[]): void => {
	const hosts = A.join(
		A.map(routing, (record: TDnsRecord): string => record.content),
		LIST_SEPARATOR,
	);
	match(A.isEmpty(routing))
		.with(true, (): void => report(STATUS.OK, DNS_MESSAGE.EMAIL_ROUTING_NONE))
		.with(false, (): void =>
			report(STATUS.WARN, DNS_MESSAGE.EMAIL_ROUTING_FOUND(hosts)),
		)
		.exhaustive();
};

const configureDelivery = async (
	context: TZoneContext,
	records: readonly TDnsRecord[],
	region: TZohoRegion,
): Promise<void> => {
	const [routing, others] = A.partition(records, isEmailRoutingMx);
	await match(A.isEmpty(routing))
		.with(true, (): Promise<void> => ensureZohoMx(context, others, region))
		.with(
			false,
			async (): Promise<void> => report(STATUS.WARN, DNS_MESSAGE.MX_SKIPPED),
		)
		.exhaustive();
	await ensureDmarc(context);
};

export const configureMail = async (
	context: TZoneContext,
	options: TZoneOptions,
): Promise<void> => {
	heading(DNS_MESSAGE.SECTION_MAIL);
	const records = await listRecords(context, {
		name: ZONE_NAME,
		type: RECORD_TYPE.MX,
	});
	if (G.isNullable(records)) {
		return;
	}
	reportEmailRouting(A.filter(records, isEmailRoutingMx));
	if (!hasZohoOptions(options)) {
		report(STATUS.INFO, DNS_MESSAGE.MAIL_NO_FLAGS);
		return;
	}
	const region = options.zohoRegion;
	if (G.isNotNullable(region)) {
		await configureDelivery(context, records, region);
	}
	if (G.isNotNullable(options.zohoVerification)) {
		await ensureVerification(context, options.zohoVerification);
	}
	if (G.isNotNullable(options.dkim)) {
		await ensureDkim(context, options.dkim);
	}
};
