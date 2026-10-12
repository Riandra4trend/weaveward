import "server-only";
import { A, S } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { logger } from "@/lib/logger";
import { LEAD_MESSAGE } from "@/messages";
import { CONTENT_TYPE, HTTP_HEADER } from "@/shared/http";
import { LOCAL_CLIENT_ADDRESS } from "./client-address";
import {
	LEAD_FIELD,
	LEAD_HTTP_METHOD,
	LEAD_TURNSTILE_ACTION,
} from "./contract";
import { ELeadRejected, LEAD_REJECTION } from "./errors";
import { LEAD_LOG_EVENT } from "./log-event";

export const TURNSTILE_OUTCOME = {
	PASSED: "passed",
	NOT_CONFIGURED: "not_configured",
	MISSING_TOKEN: "missing_token",
	REJECTED: "rejected",
	UNREACHABLE: "unreachable",
} as const;

export type TTurnstileOutcome =
	(typeof TURNSTILE_OUTCOME)[keyof typeof TURNSTILE_OUTCOME];

export type TTurnstileVerdict = {
	outcome: TTurnstileOutcome;
	providerStatus?: number;
	errorCodes?: readonly string[];
	error?: unknown;
};

type TSiteverifyRequest = {
	secret: string;
	response: string;
	remoteip?: string;
};

const SITEVERIFY_URL =
	"https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TIMEOUT_MS = 10_000;
const ERROR_CODES_FIELD = "error-codes";
const ACTION_MISMATCH = "action-mismatch";
const MAX_ERROR_CODES = 5;

const siteverifyRequest = (
	secret: string,
	token: string,
	address: string,
): TSiteverifyRequest => ({
	secret,
	response: token,
	...(address === LOCAL_CLIENT_ADDRESS ? {} : { remoteip: address }),
});

const providerErrorCodes = (body: unknown): readonly string[] =>
	match(body)
		.with({ success: true }, (): readonly string[] => [ACTION_MISMATCH])
		.with(
			{ [ERROR_CODES_FIELD]: P.array(P.string) },
			(result): readonly string[] =>
				A.take(result[ERROR_CODES_FIELD], MAX_ERROR_CODES),
		)
		.otherwise((): readonly string[] => []);

const verdictOf = (response: Response, body: unknown): TTurnstileVerdict =>
	match({ ok: response.ok, body })
		.with(
			{ ok: true, body: { success: true, action: LEAD_TURNSTILE_ACTION } },
			(): TTurnstileVerdict => ({ outcome: TURNSTILE_OUTCOME.PASSED }),
		)
		.otherwise(
			(): TTurnstileVerdict => ({
				outcome: TURNSTILE_OUTCOME.REJECTED,
				providerStatus: response.status,
				errorCodes: providerErrorCodes(body),
			}),
		);

export const verifyTurnstile = async (
	token: string,
	address: string,
	secret: string | undefined,
): Promise<TTurnstileVerdict> => {
	if (!secret) {
		return { outcome: TURNSTILE_OUTCOME.NOT_CONFIGURED };
	}
	if (S.isEmpty(token)) {
		return { outcome: TURNSTILE_OUTCOME.MISSING_TOKEN };
	}
	try {
		const response = await fetch(SITEVERIFY_URL, {
			method: LEAD_HTTP_METHOD.POST,
			headers: { [HTTP_HEADER.CONTENT_TYPE]: CONTENT_TYPE.JSON },
			body: JSON.stringify(siteverifyRequest(secret, token, address)),
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});
		return verdictOf(response, await response.json());
	} catch (error) {
		return { outcome: TURNSTILE_OUTCOME.UNREACHABLE, error };
	}
};

const isHuman = (verdict: TTurnstileVerdict): boolean =>
	verdict.outcome === TURNSTILE_OUTCOME.PASSED ||
	verdict.outcome === TURNSTILE_OUTCOME.NOT_CONFIGURED;

const logTurnstileFailure = (
	verdict: TTurnstileVerdict,
	requestId: string,
): void => {
	const fields = { requestId, ...verdict };
	match(verdict.outcome)
		.with(TURNSTILE_OUTCOME.UNREACHABLE, (): void =>
			logger.warn(LEAD_LOG_EVENT.TURNSTILE_FAILED, fields),
		)
		.otherwise((): void =>
			logger.info(LEAD_LOG_EVENT.TURNSTILE_FAILED, fields),
		);
};

export const requireHuman = async (
	token: string,
	address: string,
	secret: string | undefined,
	requestId: string,
): Promise<void> => {
	const verdict = await verifyTurnstile(token, address, secret);
	if (isHuman(verdict)) {
		return;
	}
	logTurnstileFailure(verdict, requestId);
	throw new ELeadRejected(LEAD_REJECTION.SECURITY_CHECK, {
		fields: {
			[LEAD_FIELD.TURNSTILE_TOKEN]: LEAD_MESSAGE.SECURITY_CHECK_FAILED,
		},
	});
};
