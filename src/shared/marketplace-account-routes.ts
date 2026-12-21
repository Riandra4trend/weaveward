import { S } from "@mobily/ts-belt";
import { MARKETPLACE_PATH } from "./marketplace-routes";

export const MARKETPLACE_ACCOUNT_API_ROUTE = {
	AUTH_VERIFY_RESEND: "/api/marketplace/auth/verify/resend",
	ACCOUNT_PREFERENCES: "/api/marketplace/account/preferences",
	ACCOUNT_DELETION: "/api/marketplace/account/deletion",
	DOWNLOADS: "/api/marketplace/downloads",
	DOWNLOAD: "/api/marketplace/downloads/[token]",
} as const;

export const MARKETPLACE_ACCOUNT_PARAM = {
	TOKEN: "token",
	RETURN_TO: "next",
	NOTICE: "notice",
} as const;

export const MARKETPLACE_ACCOUNT_NOTICE = {
	DOWNLOAD_EXPIRED: "download-expired",
	DOWNLOAD_UNAVAILABLE: "download-unavailable",
	VERIFIED: "verified",
	RESET: "reset",
} as const;

export type TMarketplaceAccountNotice =
	(typeof MARKETPLACE_ACCOUNT_NOTICE)[keyof typeof MARKETPLACE_ACCOUNT_NOTICE];

const QUERY_SEPARATOR = "?";
const LOCAL_PATH = /^\/(?!\/)[^\s\\]*$/;

const withQuery = (path: string, key: string, value: string): string =>
	`${path}${QUERY_SEPARATOR}${new URLSearchParams({ [key]: value }).toString()}`;

export const marketplaceTokenPath = (path: string, token: string): string =>
	withQuery(path, MARKETPLACE_ACCOUNT_PARAM.TOKEN, token);

export const marketplaceNoticePath = (
	path: string,
	notice: TMarketplaceAccountNotice,
): string => withQuery(path, MARKETPLACE_ACCOUNT_PARAM.NOTICE, notice);

export const safeReturnPath = (value: string | null | undefined): string =>
	value && LOCAL_PATH.test(value) && S.startsWith(value, MARKETPLACE_PATH.ROOT)
		? value
		: MARKETPLACE_PATH.ACCOUNT;

export const marketplaceLoginPath = (returnTo: string): string =>
	withQuery(
		MARKETPLACE_PATH.ACCOUNT_LOGIN,
		MARKETPLACE_ACCOUNT_PARAM.RETURN_TO,
		safeReturnPath(returnTo),
	);
