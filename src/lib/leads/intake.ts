import "server-only";
import { A, D, G, S } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import type { z } from "zod";
import {
	type EAppError,
	ERROR_CODE,
	isAppError,
	readJsonBody,
	type TErrorFields,
} from "@/lib/http";
import { logger } from "@/lib/logger";
import { ERROR_MESSAGE } from "@/messages";
import { HTTP_HEADER } from "@/shared/http";
import { LEAD_FIELD, LEAD_LIMIT } from "./contract";
import { ELeadRejected, LEAD_REJECTION, type TLeadRejection } from "./errors";
import { LEAD_LOG_EVENT } from "./log-event";
import { allowedLeadOrigin } from "./origin";
import { leadSchema, type TLeadInput } from "./schema";

const MAX_LOGGED_ORIGIN = 200;

const loggedOrigin = (origin: string | null): string | null =>
	G.isString(origin) ? S.slice(origin, 0, MAX_LOGGED_ORIGIN) : null;

export const requireLeadOrigin = (
	request: Request,
	requestId: string,
): string => {
	const origin = request.headers.get(HTTP_HEADER.ORIGIN);
	const allowed = allowedLeadOrigin(
		origin,
		request.url,
		request.headers.get(HTTP_HEADER.HOST),
		process.env.NEXT_PUBLIC_SITE_URL,
	);
	if (origin === null || !allowed) {
		logger.info(LEAD_LOG_EVENT.ORIGIN_REJECTED, {
			requestId,
			origin: loggedOrigin(origin),
		});
		throw new ELeadRejected(LEAD_REJECTION.FORBIDDEN_ORIGIN);
	}
	return origin;
};

const bodyRejectionOf = (error: EAppError): TLeadRejection =>
	match(error)
		.with(
			{ code: ERROR_CODE.UNSUPPORTED_MEDIA_TYPE },
			(): TLeadRejection => LEAD_REJECTION.UNSUPPORTED_FORMAT,
		)
		.with(
			{ code: ERROR_CODE.PAYLOAD_TOO_LARGE },
			(): TLeadRejection => LEAD_REJECTION.TOO_LARGE,
		)
		.with(
			{ message: ERROR_MESSAGE.REQUEST_EMPTY },
			(): TLeadRejection => LEAD_REJECTION.EMPTY,
		)
		.otherwise((): TLeadRejection => LEAD_REJECTION.UNREADABLE);

export const readLeadBody = async (
	request: Request,
	requestId: string,
): Promise<unknown> => {
	try {
		return await readJsonBody(request, LEAD_LIMIT.BODY_BYTES_MAX);
	} catch (error) {
		const reason = isAppError(error)
			? bodyRejectionOf(error)
			: LEAD_REJECTION.UNREADABLE;
		logger.info(LEAD_LOG_EVENT.BODY_REJECTED, { requestId, reason });
		throw new ELeadRejected(reason);
	}
};

const isFilled = (value: unknown): boolean => Boolean(value);

const isHoneypotFilled = (body: unknown): boolean =>
	match(body)
		.with({ [LEAD_FIELD.WEBSITE]: P.when(isFilled) }, (): boolean => true)
		.otherwise((): boolean => false);

export const rejectHoneypot = (body: unknown, requestId: string): void => {
	if (!isHoneypotFilled(body)) {
		return;
	}
	logger.info(LEAD_LOG_EVENT.HONEYPOT_TRIGGERED, { requestId });
	throw new ELeadRejected(LEAD_REJECTION.HONEYPOT);
};

const fieldErrors = (error: z.ZodError): TErrorFields => {
	const fieldIssues = A.filter(error.issues, (issue): boolean =>
		A.isNotEmpty(issue.path),
	);
	return D.fromPairs(
		A.map(fieldIssues, (issue): readonly [string, string] => [
			String(issue.path[0]),
			issue.message,
		]),
	);
};

export const parseLeadInput = (
	body: unknown,
	requestId: string,
): TLeadInput => {
	const parsed = leadSchema.safeParse(body);
	if (parsed.success) {
		return parsed.data;
	}
	const fields = fieldErrors(parsed.error);
	logger.info(LEAD_LOG_EVENT.VALIDATION_FAILED, {
		requestId,
		fields: D.keys(fields),
	});
	throw new ELeadRejected(LEAD_REJECTION.INVALID_FIELDS, { fields });
};
