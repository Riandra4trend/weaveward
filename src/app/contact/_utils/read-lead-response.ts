import { O } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import type { TErrorFields } from "@/lib/http";
import { CONTACT_MESSAGE } from "@/messages";
import { HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import {
	LEAD_OUTCOME,
	type TLeadFailed,
	type TLeadOutcome,
} from "../_constants/lead-outcome";

const failed = (
	response: Response,
	message: string,
	fields: TErrorFields,
	reference: string | undefined,
): TLeadFailed => ({
	kind: LEAD_OUTCOME.FAILED,
	failure: {
		message,
		fields,
		reference:
			response.status >= HTTP_STATUS.INTERNAL_SERVER_ERROR
				? reference
				: undefined,
	},
});

const headerReference = (response: Response): string | undefined =>
	response.headers.get(HTTP_HEADER.REQUEST_ID) ??
	response.headers.get(HTTP_HEADER.CF_RAY) ??
	undefined;

export const connectionFailure = (): TLeadFailed => ({
	kind: LEAD_OUTCOME.FAILED,
	failure: { message: CONTACT_MESSAGE.CONNECTION_FAILED, fields: {} },
});

export const readLeadResponse = async (
	response: Response,
): Promise<TLeadOutcome> => {
	const body: unknown = await O.fromPromise(response.json());
	return match({ ok: response.ok, body })
		.with(
			{ ok: true, body: { saved: true, reference: P.string } },
			(saved): TLeadOutcome => ({
				kind: LEAD_OUTCOME.SAVED,
				reference: saved.body.reference,
			}),
		)
		.with(
			{
				body: {
					error: {
						message: P.string,
						fields: P.optional(P.record(P.string, P.string)),
						reference: P.optional(P.string),
					},
				},
			},
			(rejected): TLeadOutcome =>
				failed(
					response,
					rejected.body.error.message,
					rejected.body.error.fields ?? {},
					rejected.body.error.reference ?? headerReference(response),
				),
		)
		.otherwise(
			(): TLeadOutcome =>
				failed(
					response,
					CONTACT_MESSAGE.SAVE_FAILED,
					{},
					headerReference(response),
				),
		);
};
