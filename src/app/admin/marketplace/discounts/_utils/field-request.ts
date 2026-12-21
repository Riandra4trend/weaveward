import { D, G, pipe } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	FETCH_CACHE,
	NETWORK_FAILURE_STATUS,
	type TRequestMethod,
} from "../../../_constants/request";
import { alertOf, type TAdminAlert } from "../../../_utils/admin-alert";
import { jsonRequest } from "../../../_utils/cms-client";
import { parseErrorEnvelope } from "../../../_utils/cms-error-envelope";

const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export type TFieldFailure = {
	status: number;
	alert: TAdminAlert;
	fields: Record<string, string>;
};

const readJson = async (response: Response): Promise<unknown> => {
	try {
		return await response.json();
	} catch {
		return null;
	}
};

const stringFields = (
	fields: Record<string, unknown> | undefined,
): Record<string, string> =>
	pipe(fields ?? {}, D.filter(G.isString)) as Record<string, string>;

export const sendWithFields = async (
	path: string,
	method: TRequestMethod,
	body: unknown,
): Promise<TFieldFailure | null> => {
	try {
		const response = await fetch(path, {
			cache: FETCH_CACHE,
			...jsonRequest(method, body),
		});
		if (response.ok) {
			return null;
		}
		const envelope = parseErrorEnvelope(await readJson(response));
		return {
			status: response.status,
			alert: {
				message: envelope?.message || SHELL.ACTION_FAILED,
				reference: envelope?.reference,
			},
			fields: stringFields(envelope?.fields),
		};
	} catch {
		return {
			status: NETWORK_FAILURE_STATUS,
			alert: alertOf(SHELL.UNREACHABLE),
			fields: {},
		};
	}
};
