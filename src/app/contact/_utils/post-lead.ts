import { O } from "@mobily/ts-belt";
import { LEAD_HTTP_METHOD, type TLeadPayload } from "@/lib/leads/contract";
import { CONTENT_TYPE, HTTP_HEADER } from "@/shared/http";
import { ROUTE } from "@/shared/routes";
import type { TLeadOutcome } from "../_constants/lead-outcome";
import { connectionFailure, readLeadResponse } from "./read-lead-response";

export const postLead = async (
	payload: TLeadPayload,
): Promise<TLeadOutcome> => {
	const response = await O.fromPromise(
		fetch(ROUTE.API_LEADS, {
			method: LEAD_HTTP_METHOD.POST,
			headers: { [HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON },
			body: JSON.stringify(payload),
		}),
	);
	return response ? readLeadResponse(response) : connectionFailure();
};
