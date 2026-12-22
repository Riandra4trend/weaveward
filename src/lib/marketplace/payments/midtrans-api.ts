import { A, O } from "@mobily/ts-belt";
import { z } from "zod";
import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { CONTENT_TYPE, HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_LOG_EVENT, MIDTRANS_PATH } from "../constants";
import { marketplacePaymentError } from "../errors";
import { requireMidtransServerKey, type TMidtransConfig } from "./config";
import {
	MIDTRANS_AUTH,
	MIDTRANS_KEY_SCOPE,
	MIDTRANS_OPERATION,
	MIDTRANS_STATUS_CODE,
	type TMidtransOperation,
} from "./constants";
import type { TSnapTransactionRequest } from "./snap-payload";

export type TMidtransFetch = (
	input: string,
	init: RequestInit,
) => Promise<Response>;

const HTTP_METHOD = {
	GET: "GET",
	POST: "POST",
} as const;

export const snapTransactionSchema = z.object({
	token: z.string().min(1),
	redirect_url: z.url(),
});

export type TSnapTransaction = z.infer<typeof snapTransactionSchema>;

export const midtransStatusSchema = z.object({
	status_code: z.string(),
	order_id: z.string().optional(),
	transaction_id: z.string().optional(),
	transaction_status: z.string().optional(),
	fraud_status: z.string().optional(),
	gross_amount: z.string().optional(),
	currency: z.string().optional(),
	payment_type: z.string().optional(),
	signature_key: z.string().optional(),
});

export type TMidtransStatusResponse = z.infer<typeof midtransStatusSchema>;

export type TMidtransStatus = TMidtransStatusResponse & {
	order_id: string;
	transaction_id: string;
	transaction_status: string;
	gross_amount: string;
};

export const midtransAuthorization = (serverKey: string): string =>
	`${MIDTRANS_AUTH.SCHEME} ${btoa(`${serverKey}${MIDTRANS_AUTH.SEPARATOR}`)}`;

const midtransHeaders = (config: TMidtransConfig): Record<string, string> => ({
	[HTTP_HEADER.ACCEPT]: CONTENT_TYPE.JSON,
	[HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON,
	[HTTP_HEADER.AUTHORIZATION]: midtransAuthorization(
		requireMidtransServerKey(config),
	),
});

type TMidtransReply = {
	status: number;
	body: unknown;
};

const requestJson = async (
	fetcher: TMidtransFetch,
	url: string,
	init: RequestInit,
): Promise<TMidtransReply> => {
	const response = await fetcher(url, init).catch((cause: unknown): never => {
		throw marketplacePaymentError(
			MARKETPLACE_MESSAGE.PAYMENT.GATEWAY_UNREACHABLE,
			cause,
		);
	});
	const body: unknown = await response.json().catch((): null => null);
	return { status: response.status, body };
};

const gatewayFailed = (reply: TMidtransReply): never => {
	throw marketplacePaymentError(MARKETPLACE_MESSAGE.PAYMENT.GATEWAY_FAILED, {
		status: reply.status,
		body: reply.body,
	});
};

const replyStatusCodeSchema = z.object({ status_code: z.coerce.string() });

const KEY_REJECTED_STATUSES: readonly string[] = [
	String(HTTP_STATUS.UNAUTHORIZED),
	String(HTTP_STATUS.FORBIDDEN),
];

const rejectUnauthorizedKey = (
	reply: TMidtransReply,
	operation: TMidtransOperation,
): void => {
	const bodyCode = replyStatusCodeSchema.safeParse(reply.body);
	const codes = [
		String(reply.status),
		bodyCode.success ? bodyCode.data.status_code : "",
	];
	const rejected = O.toNullable(
		A.find(codes, (code: string): boolean =>
			A.includes(KEY_REJECTED_STATUSES, code),
		),
	);
	if (rejected === null) {
		return;
	}
	logger.error(MARKETPLACE_LOG_EVENT.MIDTRANS_KEY_REJECTED, {
		operation,
		status: rejected,
		requiredScope: MIDTRANS_KEY_SCOPE[operation],
		body: reply.body,
	});
	throw marketplacePaymentError(
		MARKETPLACE_MESSAGE.ERROR.PAYMENT_NOT_CONFIGURED,
		{ status: rejected, operation },
	);
};

export const createSnapTransaction = async (
	config: TMidtransConfig,
	request: TSnapTransactionRequest,
	fetcher: TMidtransFetch,
): Promise<TSnapTransaction> => {
	const reply = await requestJson(
		fetcher,
		`${config.appOrigin}${MIDTRANS_PATH.SNAP_TRANSACTIONS}`,
		{
			method: HTTP_METHOD.POST,
			headers: midtransHeaders(config),
			body: JSON.stringify(request),
		},
	);
	rejectUnauthorizedKey(reply, MIDTRANS_OPERATION.SNAP_WRITE);
	const parsed = snapTransactionSchema.safeParse(reply.body);
	return parsed.success && reply.status < HTTP_STATUS.BAD_REQUEST
		? parsed.data
		: gatewayFailed(reply);
};

const isCompleteStatus = (
	status: TMidtransStatusResponse,
): status is TMidtransStatus =>
	status.status_code !== MIDTRANS_STATUS_CODE.NOT_FOUND &&
	Boolean(status.order_id) &&
	Boolean(status.transaction_id) &&
	Boolean(status.transaction_status) &&
	Boolean(status.gross_amount);

export const fetchMidtransStatus = async (
	config: TMidtransConfig,
	orderNumber: string,
	fetcher: TMidtransFetch,
): Promise<TMidtransStatus | null> => {
	const reply = await requestJson(
		fetcher,
		`${config.apiOrigin}${MIDTRANS_PATH.STATUS_PREFIX}${encodeURIComponent(orderNumber)}${MIDTRANS_PATH.STATUS_SUFFIX}`,
		{ method: HTTP_METHOD.GET, headers: midtransHeaders(config) },
	);
	rejectUnauthorizedKey(reply, MIDTRANS_OPERATION.STATUS_READ);
	if (reply.status === HTTP_STATUS.NOT_FOUND) {
		return null;
	}
	const parsed = midtransStatusSchema.safeParse(reply.body);
	if (!parsed.success || reply.status >= HTTP_STATUS.BAD_REQUEST) {
		return gatewayFailed(reply);
	}
	return isCompleteStatus(parsed.data) ? parsed.data : null;
};
