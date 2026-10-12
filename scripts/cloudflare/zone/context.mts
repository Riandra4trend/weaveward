import { match } from "ts-pattern";
import {
	API_OUTCOME,
	describeFailure,
	type TApiFailed,
	type TApiOk,
	type TApiRequest,
	type TCloudflareClient,
} from "../lib/api-client.mjs";
import { report, STATUS } from "../lib/report.mjs";
import { ZONE_MESSAGE } from "./messages.mjs";

export type TZoneContext = {
	client: TCloudflareClient;
	zoneId: string;
	apply: boolean;
};

const ZONES_PATH = "/zones/";

export const zonePath = (context: TZoneContext, suffix: string): string =>
	`${ZONES_PATH}${context.zoneId}${suffix}`;

export const readOrReport = async <T,>(
	context: TZoneContext,
	request: TApiRequest,
	what: string,
): Promise<T | null> =>
	match(await context.client.send<T>(request))
		.with({ outcome: API_OUTCOME.OK }, (ok: TApiOk<T>): T | null => ok.value)
		.with({ outcome: API_OUTCOME.FAILED }, (failure: TApiFailed): T | null => {
			report(
				STATUS.FAIL,
				ZONE_MESSAGE.READ_FAILED(what, describeFailure(failure)),
			);
			return null;
		})
		.exhaustive();

export const applyChange = async (
	context: TZoneContext,
	description: string,
	request: TApiRequest,
): Promise<boolean> => {
	if (!context.apply) {
		report(STATUS.PLAN, description);
		return true;
	}
	return match(await context.client.send<unknown>(request))
		.with({ outcome: API_OUTCOME.OK }, (): boolean => {
			report(STATUS.DONE, description);
			return true;
		})
		.with({ outcome: API_OUTCOME.FAILED }, (failure: TApiFailed): boolean => {
			report(
				STATUS.FAIL,
				ZONE_MESSAGE.CHANGE_FAILED(description, describeFailure(failure)),
			);
			return false;
		})
		.exhaustive();
};
