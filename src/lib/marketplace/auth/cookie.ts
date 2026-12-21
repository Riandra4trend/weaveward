import { A, O, pipe, S } from "@mobily/ts-belt";
import { isProductionNode } from "@/lib/cms/environment";
import { HTTP_HEADER } from "@/shared/http";
import { MARKETPLACE_COOKIE, MARKETPLACE_SESSION } from "../constants";

const COOKIE_SEPARATOR = ";";
const COOKIE_PREFIX = `${MARKETPLACE_COOKIE.SESSION}=`;
const COOKIE_ATTRIBUTES = "; Path=/; HttpOnly; SameSite=Lax; Max-Age=";
const SECURE_ATTRIBUTE = "; Secure";
const EXPIRED_MAX_AGE = 0;
const TOKEN_PATTERN = /^[\w-]{20,128}$/;

export const sessionTokenFromRequest = (request: Request): string | null =>
	pipe(
		O.fromNullable(request.headers.get(HTTP_HEADER.COOKIE)),
		O.map(S.split(COOKIE_SEPARATOR)),
		O.flatMap(
			(parts: readonly string[]): O.Option<string> =>
				A.find(A.map(parts, S.trim), S.startsWith(COOKIE_PREFIX)),
		),
		O.map(S.sliceToEnd(COOKIE_PREFIX.length)),
		O.filter((token: string): boolean => TOKEN_PATTERN.test(token)),
		O.toNullable,
	);

export const isSessionTokenShape = (
	token: string | undefined,
): token is string => token !== undefined && TOKEN_PATTERN.test(token);

const cookieHeader = (token: string, maxAge: number): string =>
	`${COOKIE_PREFIX}${token}${COOKIE_ATTRIBUTES}${maxAge}${isProductionNode() ? SECURE_ATTRIBUTE : ""}`;

export const sessionCookieHeader = (token: string): string =>
	cookieHeader(token, MARKETPLACE_SESSION.LIFETIME_SECONDS);

export const expiredSessionCookieHeader = (): string =>
	cookieHeader("", EXPIRED_MAX_AGE);
