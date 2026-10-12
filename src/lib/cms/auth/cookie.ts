import "server-only";
import { A, O, pipe, S } from "@mobily/ts-belt";
import { HTTP_HEADER } from "@/shared/http";
import { CMS_COOKIE_NAME, CMS_SESSION_SECONDS } from "../constants";
import { isProductionNode } from "../environment";

const COOKIE_SEPARATOR = ";";
const COOKIE_PREFIX = `${CMS_COOKIE_NAME}=`;
const COOKIE_ATTRIBUTES = "; Path=/; HttpOnly; SameSite=Strict; Max-Age=";
const SECURE_ATTRIBUTE = "; Secure";
const EXPIRED_MAX_AGE = 0;

export const cmsRequestCookie = (request: Request): string | undefined =>
	pipe(
		O.fromNullable(request.headers.get(HTTP_HEADER.COOKIE)),
		O.map(S.split(COOKIE_SEPARATOR)),
		O.flatMap(
			(parts: readonly string[]): O.Option<string> =>
				A.find(A.map(parts, S.trim), S.startsWith(COOKIE_PREFIX)),
		),
		O.map(S.sliceToEnd(COOKIE_PREFIX.length)),
		O.toUndefined,
	);

const cookieHeader = (token: string, maxAge: number): string =>
	`${COOKIE_PREFIX}${token}${COOKIE_ATTRIBUTES}${maxAge}${isProductionNode() ? SECURE_ATTRIBUTE : ""}`;

export const cmsSessionCookie = (token: string): string =>
	cookieHeader(token, CMS_SESSION_SECONDS);

export const cmsExpiredCookie = (): string => cookieHeader("", EXPIRED_MAX_AGE);
