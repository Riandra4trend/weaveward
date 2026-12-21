import { A, D, G, pipe } from "@mobily/ts-belt";
import type {
	TAdminProductDetail,
	TAdminProductInputValues,
} from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_HEADER } from "@/shared/http";
import {
	FETCH_CACHE,
	NETWORK_FAILURE_STATUS,
	SERVER_ERROR_STATUS,
	type TRequestMethod,
} from "../../../_constants/request";
import type { TAdminAlert } from "../../../_utils/admin-alert";
import { jsonRequest } from "../../../_utils/cms-client";
import { parseErrorEnvelope } from "../../../_utils/cms-error-envelope";
import type { TFieldErrors } from "./field-errors";

export type TProductSaveFailure = {
	status: number;
	alert: TAdminAlert;
	fields: TFieldErrors;
};

export type TProductSaveResult =
	| { ok: true; detail: TAdminProductDetail }
	| { ok: false; failure: TProductSaveFailure };

type TProductResponse = {
	product: TAdminProductDetail;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;

const unreachable: TProductSaveResult = {
	ok: false,
	failure: {
		status: NETWORK_FAILURE_STATUS,
		alert: { message: SHELL.UNREACHABLE },
		fields: {},
	},
};

const readBody = async (response: Response): Promise<unknown> => {
	try {
		return await response.json();
	} catch {
		return null;
	}
};

const stringFields = (
	fields: Record<string, unknown> | undefined,
): TFieldErrors =>
	pipe(
		D.toPairs(fields ?? {}),
		A.filterMap(([path, message]): readonly [string, string] | undefined =>
			G.isString(message) ? [path, message] : undefined,
		),
		D.fromPairs,
	);

const failureOf = (response: Response, body: unknown): TProductSaveResult => {
	const envelope = parseErrorEnvelope(body);
	const reference =
		response.status >= SERVER_ERROR_STATUS
			? (envelope?.reference ??
				response.headers.get(HTTP_HEADER.REQUEST_ID) ??
				undefined)
			: undefined;
	return {
		ok: false,
		failure: {
			status: response.status,
			alert: { message: envelope?.message || SHELL.ACTION_FAILED, reference },
			fields: stringFields(envelope?.fields),
		},
	};
};

export const sendProduct = async (
	path: string,
	method: TRequestMethod,
	input: TAdminProductInputValues,
): Promise<TProductSaveResult> => {
	try {
		const response = await fetch(path, {
			cache: FETCH_CACHE,
			...jsonRequest(method, input),
		});
		const body = await readBody(response);
		return response.ok && body !== null
			? { ok: true, detail: (body as TProductResponse).product }
			: failureOf(response, body);
	} catch {
		return unreachable;
	}
};
