import { D, G, O, pipe } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_NOTICE,
	MARKETPLACE_ACCOUNT_PARAM,
} from "@/shared/marketplace-account-routes";
import { ACCOUNT_TONE, type TAccountTone } from "../_constants/account-dom";

export type TAccountSearchParams = Promise<
	Record<string, string | string[] | undefined>
>;

export type TAccountNotice = {
	message: string;
	tone: TAccountTone;
};

const NOTICE_COPY: Readonly<Record<string, TAccountNotice>> = {
	[MARKETPLACE_ACCOUNT_NOTICE.DOWNLOAD_EXPIRED]: {
		message: MARKETPLACE_MESSAGE.ACCOUNT.DOWNLOAD_EXPIRED,
		tone: ACCOUNT_TONE.WARNING,
	},
	[MARKETPLACE_ACCOUNT_NOTICE.DOWNLOAD_UNAVAILABLE]: {
		message: MARKETPLACE_MESSAGE.ACCOUNT.DOWNLOAD_UNAVAILABLE,
		tone: ACCOUNT_TONE.NEGATIVE,
	},
	[MARKETPLACE_ACCOUNT_NOTICE.VERIFIED]: {
		message: MARKETPLACE_MESSAGE.AUTH.VERIFIED,
		tone: ACCOUNT_TONE.POSITIVE,
	},
	[MARKETPLACE_ACCOUNT_NOTICE.RESET]: {
		message: MARKETPLACE_MESSAGE.AUTH.RESET_DONE,
		tone: ACCOUNT_TONE.POSITIVE,
	},
};

export const searchParamValue = async (
	searchParams: TAccountSearchParams,
	key: string,
): Promise<string | null> => {
	const value = (await searchParams)[key];
	return G.isString(value) ? value : null;
};

export const accountNotice = async (
	searchParams: TAccountSearchParams,
): Promise<TAccountNotice | null> => {
	const notice = await searchParamValue(
		searchParams,
		MARKETPLACE_ACCOUNT_PARAM.NOTICE,
	);
	return notice === null
		? null
		: pipe(D.get(NOTICE_COPY, notice), O.toNullable);
};
