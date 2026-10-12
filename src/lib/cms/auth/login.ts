import "server-only";
import { A, O, pipe, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import type { TRequestContext } from "@/lib/http";
import { logger } from "@/lib/logger";
import { CMS_MESSAGE } from "@/messages";
import { HTTP_HEADER } from "@/shared/http";
import {
	cmsEnvironment,
	TRUST_PROXY_ENABLED,
	type TCmsRuntime,
} from "../environment";
import { cmsRateLimited, cmsUnauthorized, cmsUnavailable } from "../error";
import { CMS_LOG_EVENT, cmsLogFields } from "../log-event";
import { cmsStore, type TCmsStore } from "../store";
import type { TCmsLoginResult, TCmsSession } from "../types";
import { authConfiguration } from "./configuration";
import { cmsRequestCookie } from "./cookie";
import { hmacSignature } from "./crypto";
import { verifyCmsPassword } from "./password";
import {
	SESSION_LIFETIME_MS,
	signSessionToken,
	verifyCmsSession,
} from "./session";

const FORWARDED_SEPARATOR = ",";
const LOCAL_CLIENT = "local";

const forwardedAddress = (request: Request): string | undefined =>
	pipe(
		O.fromNullable(request.headers.get(HTTP_HEADER.FORWARDED_FOR)),
		O.map(S.split(FORWARDED_SEPARATOR)),
		O.flatMap((parts: readonly string[]): O.Option<string> => A.head(parts)),
		O.map(S.trim),
		O.toUndefined,
	);

const clientAddress = (
	request: Request,
	runtime: TCmsRuntime,
): string | undefined =>
	match(runtime)
		.with({ cloudflare: true }, (): string | undefined =>
			request.headers.get(HTTP_HEADER.CF_CONNECTING_IP)?.trim(),
		)
		.when(
			(value): boolean => value.env.TRUST_PROXY === TRUST_PROXY_ENABLED,
			(): string | undefined => forwardedAddress(request),
		)
		.otherwise((): undefined => undefined);

const openSession = async (
	secret: string,
	store: TCmsStore,
): Promise<TCmsLoginResult> => {
	const now = Date.now();
	const session: TCmsSession = {
		id: crypto.randomUUID(),
		iat: now,
		exp: now + SESSION_LIFETIME_MS,
	};
	const token = await signSessionToken(secret, session);
	await store.createSession(session.id, session.exp);
	return { token, expiresAt: new Date(session.exp).toISOString() };
};

export const loginCms = async (
	request: Request,
	password: string,
	context: TRequestContext,
	store: TCmsStore = cmsStore(),
): Promise<TCmsLoginResult> => {
	const configuration = authConfiguration();
	const runtime = cmsEnvironment();
	const address = clientAddress(request, runtime);
	if (runtime.cloudflare && !address) {
		throw cmsUnavailable(CMS_MESSAGE.ERROR.CLIENT_ADDRESS_UNAVAILABLE);
	}
	const clientHash = await hmacSignature(
		configuration.secret,
		address || LOCAL_CLIENT,
	);
	if (!(await store.reserveLogin(clientHash, Date.now()))) {
		logger.warn(CMS_LOG_EVENT.LOGIN_RATE_LIMITED, cmsLogFields(context));
		throw cmsRateLimited();
	}
	if (!(await verifyCmsPassword(password, configuration.parts))) {
		logger.warn(CMS_LOG_EVENT.LOGIN_FAILED, cmsLogFields(context));
		throw cmsUnauthorized(CMS_MESSAGE.ERROR.INCORRECT_PASSWORD);
	}
	const result = await openSession(configuration.secret, store);
	logger.info(CMS_LOG_EVENT.LOGIN_SUCCEEDED, {
		...cmsLogFields(context),
		expiresAt: result.expiresAt,
	});
	return result;
};

export const logoutCms = async (
	request: Request,
	context: TRequestContext,
): Promise<void> => {
	const session = await verifyCmsSession(cmsRequestCookie(request));
	if (!session) {
		return;
	}
	await cmsStore().deleteSession(session.id);
	logger.info(CMS_LOG_EVENT.LOGGED_OUT, cmsLogFields(context));
};
