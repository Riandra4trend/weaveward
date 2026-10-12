import { A, G } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	API_OUTCOME,
	describeFailure,
	HTTP_METHOD,
	type TApiFailed,
	type TApiOk,
	type TCloudflareClient,
} from "../lib/api-client.mjs";
import { detail, heading, report, STATUS } from "../lib/report.mjs";
import { ZONE_NAME, ZONE_STATUS, ZONE_TYPE_FULL } from "./constants.mjs";
import { ZONE_MESSAGE } from "./messages.mjs";

export type TZonePlan = {
	name?: string;
};

export type TZone = {
	id: string;
	name: string;
	status: string;
	name_servers?: readonly string[];
	plan?: TZonePlan;
};

export type TZoneLookup = {
	client: TCloudflareClient;
	accountId: string;
	apply: boolean;
	createZone: boolean;
};

const ZONES_PATH = "/zones";
const NAME_FILTER = "name";
const ACCOUNT_FILTER = "account.id";
const LIST_SEPARATOR = ", ";

const reportPending = (zone: TZone): void => {
	report(STATUS.WARN, ZONE_MESSAGE.ZONE_PENDING(zone.status));
	detail(
		ZONE_MESSAGE.ZONE_NAMESERVERS(
			A.join(zone.name_servers ?? [], LIST_SEPARATOR),
		),
	);
	detail(ZONE_MESSAGE.ZONE_DNSSEC);
};

const stop = (): null => {
	report(STATUS.INFO, ZONE_MESSAGE.ZONE_STOP);
	return null;
};

const createZone = async (lookup: TZoneLookup): Promise<void> => {
	if (!lookup.apply) {
		report(STATUS.PLAN, ZONE_MESSAGE.ZONE_CREATE);
		return;
	}
	const result = await lookup.client.send<TZone>({
		method: HTTP_METHOD.POST,
		path: ZONES_PATH,
		body: {
			account: { id: lookup.accountId },
			name: ZONE_NAME,
			type: ZONE_TYPE_FULL,
		},
	});
	match(result)
		.with({ outcome: API_OUTCOME.OK }, (created: TApiOk<TZone>): void => {
			report(STATUS.DONE, ZONE_MESSAGE.ZONE_CREATE);
			reportPending(created.value);
		})
		.with({ outcome: API_OUTCOME.FAILED }, (failure: TApiFailed): void => {
			report(
				STATUS.FAIL,
				ZONE_MESSAGE.CHANGE_FAILED(
					ZONE_MESSAGE.ZONE_CREATE,
					describeFailure(failure),
				),
			);
		})
		.exhaustive();
};

const handleMissing = async (lookup: TZoneLookup): Promise<null> => {
	report(STATUS.WARN, ZONE_MESSAGE.ZONE_MISSING);
	await match(lookup.createZone)
		.with(true, (): Promise<void> => createZone(lookup))
		.with(
			false,
			async (): Promise<void> => detail(ZONE_MESSAGE.ZONE_CREATE_HINT),
		)
		.exhaustive();
	return stop();
};

const handleFound = (lookup: TZoneLookup, zone: TZone): TZone | null => {
	if (lookup.createZone) {
		report(STATUS.INFO, ZONE_MESSAGE.ZONE_EXISTS_IGNORED);
	}
	if (zone.status !== ZONE_STATUS.ACTIVE) {
		reportPending(zone);
		return stop();
	}
	report(
		STATUS.OK,
		ZONE_MESSAGE.ZONE_ACTIVE(zone.id, zone.plan?.name ?? ZONE_MESSAGE.UNKNOWN),
	);
	return zone;
};

export const resolveZone = async (
	lookup: TZoneLookup,
): Promise<TZone | null> => {
	heading(ZONE_MESSAGE.SECTION_ZONE);
	const result = await lookup.client.send<readonly TZone[]>({
		method: HTTP_METHOD.GET,
		path: ZONES_PATH,
		query: { [NAME_FILTER]: ZONE_NAME, [ACCOUNT_FILTER]: lookup.accountId },
	});
	return match(result)
		.with(
			{ outcome: API_OUTCOME.FAILED },
			(failure: TApiFailed): Promise<null> => {
				report(
					STATUS.FAIL,
					ZONE_MESSAGE.READ_FAILED(
						ZONE_MESSAGE.ZONES_LABEL,
						describeFailure(failure),
					),
				);
				return Promise.resolve(stop());
			},
		)
		.with(
			{ outcome: API_OUTCOME.OK },
			(found: TApiOk<readonly TZone[]>): Promise<TZone | null> => {
				const zone = A.head(found.value);
				return G.isNullable(zone)
					? handleMissing(lookup)
					: Promise.resolve(handleFound(lookup, zone));
			},
		)
		.exhaustive();
};
