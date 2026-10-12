import "server-only";
import { A, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { z } from "zod";
import { CMS_SESSION_SECONDS } from "../constants";
import { cmsStore, type TCmsStore } from "../store";
import type { TCmsSession } from "../types";
import { authConfiguration, cmsAuthConfigured } from "./configuration";
import { hmacMatches, hmacSignature } from "./crypto";
import { base64url, decodeBase64Url, utf8Bytes } from "./encoding";

export const CMS_SESSION_REJECTION = {
	MISSING: "missing",
	NOT_CONFIGURED: "not_configured",
	MALFORMED: "malformed",
	SIGNATURE: "signature",
	EXPIRED: "expired",
	REVOKED: "revoked",
} as const;

export type TCmsSessionRejection =
	(typeof CMS_SESSION_REJECTION)[keyof typeof CMS_SESSION_REJECTION];

export type TCmsSessionCheck = {
	session: TCmsSession | null;
	rejection?: TCmsSessionRejection;
};

const MAX_TOKEN_LENGTH = 2048;
const TOKEN_SEPARATOR = ".";
const TOKEN_PIECES = 2;
const SESSION_ID_PATTERN = /^[a-f0-9-]{36}$/;
export const SESSION_LIFETIME_MS = CMS_SESSION_SECONDS * 1000;

const sessionClaimsSchema = z.object({
	id: z.string().regex(SESSION_ID_PATTERN),
	exp: z.number().int(),
	iat: z.number().int(),
});

const rejected = (rejection: TCmsSessionRejection): TCmsSessionCheck => ({
	session: null,
	rejection,
});

const parseClaims = (payload: string): TCmsSession | null => {
	const bytes = decodeBase64Url(payload);
	if (!bytes) {
		return null;
	}
	try {
		const parsed = sessionClaimsSchema.safeParse(
			JSON.parse(new TextDecoder().decode(bytes)),
		);
		return parsed.success ? parsed.data : null;
	} catch {
		return null;
	}
};

const signatureMatches = async (
	secret: string,
	payload: string,
	signature: string,
): Promise<boolean> => {
	const bytes = decodeBase64Url(signature);
	if (!bytes) {
		return false;
	}
	try {
		return await hmacMatches(secret, bytes, payload);
	} catch {
		return false;
	}
};

const claimsCheck = (
	claims: TCmsSession | null,
	now: number,
): TCmsSessionCheck => {
	if (!claims) {
		return rejected(CMS_SESSION_REJECTION.MALFORMED);
	}
	return match(claims)
		.when(
			(value): boolean =>
				value.exp - value.iat !== SESSION_LIFETIME_MS || value.iat > now,
			(): TCmsSessionCheck => rejected(CMS_SESSION_REJECTION.MALFORMED),
		)
		.when(
			(value): boolean => value.exp <= now,
			(): TCmsSessionCheck => rejected(CMS_SESSION_REJECTION.EXPIRED),
		)
		.otherwise((session): TCmsSessionCheck => ({ session }));
};

const signedClaims = async (
	token: string,
	secret: string,
): Promise<TCmsSessionCheck> => {
	const pieces = S.split(token, TOKEN_SEPARATOR);
	const payload = A.getUndefined(pieces, 0);
	const signature = A.getUndefined(pieces, 1);
	if (pieces.length !== TOKEN_PIECES || !payload || !signature) {
		return rejected(CMS_SESSION_REJECTION.MALFORMED);
	}
	if (!(await signatureMatches(secret, payload, signature))) {
		return rejected(CMS_SESSION_REJECTION.SIGNATURE);
	}
	return claimsCheck(parseClaims(payload), Date.now());
};

export const inspectCmsSession = async (
	token: string | undefined,
	store: TCmsStore = cmsStore(),
): Promise<TCmsSessionCheck> => {
	if (!token) {
		return rejected(CMS_SESSION_REJECTION.MISSING);
	}
	if (!cmsAuthConfigured()) {
		return rejected(CMS_SESSION_REJECTION.NOT_CONFIGURED);
	}
	if (token.length > MAX_TOKEN_LENGTH) {
		return rejected(CMS_SESSION_REJECTION.MALFORMED);
	}
	const check = await signedClaims(token, authConfiguration().secret);
	if (!check.session) {
		return check;
	}
	return (await store.hasSession(check.session.id, Date.now()))
		? check
		: rejected(CMS_SESSION_REJECTION.REVOKED);
};

export const verifyCmsSession = async (
	token: string | undefined,
	store: TCmsStore = cmsStore(),
): Promise<TCmsSession | null> =>
	(await inspectCmsSession(token, store)).session;

export const signSessionToken = async (
	secret: string,
	session: TCmsSession,
): Promise<string> => {
	const payload = base64url(utf8Bytes(JSON.stringify(session)));
	const signature = await hmacSignature(secret, payload);
	return `${payload}${TOKEN_SEPARATOR}${signature}`;
};
