import { match } from "ts-pattern";
import {
	ENTITLEMENT_KIND,
	ENTITLEMENT_STATUS,
	ORDER_STATUS,
	type TEntitlementKind,
	type TEntitlementStatus,
	type TOrderStatus,
} from "@/lib/marketplace/constants/order";
import {
	LICENSE_TIER,
	type TLicenseTier,
} from "@/lib/marketplace/constants/product";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ACCOUNT_TONE, type TAccountTone } from "../_constants/account-dom";

const ORDER = MARKETPLACE_MESSAGE.ORDER;
const ACCOUNT = MARKETPLACE_MESSAGE.ACCOUNT;

const KILOBYTE = 1024;
const MEGABYTE = KILOBYTE * KILOBYTE;
const MEGABYTE_DECIMALS = 1;

export type TStatusCopy = {
	label: string;
	tone: TAccountTone;
};

export const ORDER_STATUS_COPY: Readonly<Record<TOrderStatus, TStatusCopy>> = {
	[ORDER_STATUS.PENDING]: {
		label: ORDER.STATUS_PENDING,
		tone: ACCOUNT_TONE.WARNING,
	},
	[ORDER_STATUS.PAID]: {
		label: ORDER.STATUS_PAID,
		tone: ACCOUNT_TONE.POSITIVE,
	},
	[ORDER_STATUS.FAILED]: {
		label: ORDER.STATUS_FAILED,
		tone: ACCOUNT_TONE.NEGATIVE,
	},
	[ORDER_STATUS.EXPIRED]: {
		label: ORDER.STATUS_EXPIRED,
		tone: ACCOUNT_TONE.NEUTRAL,
	},
	[ORDER_STATUS.CANCELLED]: {
		label: ORDER.STATUS_CANCELLED,
		tone: ACCOUNT_TONE.NEUTRAL,
	},
	[ORDER_STATUS.REFUNDED]: {
		label: ORDER.STATUS_REFUNDED,
		tone: ACCOUNT_TONE.NEUTRAL,
	},
};

export const ENTITLEMENT_STATUS_COPY: Readonly<
	Record<TEntitlementStatus, TStatusCopy>
> = {
	[ENTITLEMENT_STATUS.PENDING]: {
		label: ORDER.ENTITLEMENT_PENDING,
		tone: ACCOUNT_TONE.WARNING,
	},
	[ENTITLEMENT_STATUS.GRANTED]: {
		label: ORDER.ENTITLEMENT_GRANTED,
		tone: ACCOUNT_TONE.POSITIVE,
	},
	[ENTITLEMENT_STATUS.REVOKED]: {
		label: ORDER.ENTITLEMENT_REVOKED,
		tone: ACCOUNT_TONE.NEGATIVE,
	},
};

export const LICENSE_TIER_LABEL: Readonly<Record<TLicenseTier, string>> = {
	[LICENSE_TIER.PERSONAL]: ORDER.LICENSE_PERSONAL,
	[LICENSE_TIER.COMMERCIAL]: ORDER.LICENSE_COMMERCIAL,
	[LICENSE_TIER.EXTENDED]: ORDER.LICENSE_EXTENDED,
	[LICENSE_TIER.AGENCY]: ORDER.LICENSE_AGENCY,
};

export const ENTITLEMENT_KIND_LABEL: Readonly<
	Record<TEntitlementKind, string>
> = {
	[ENTITLEMENT_KIND.DESIGN]: ACCOUNT.KIND_DESIGN,
	[ENTITLEMENT_KIND.SOURCE]: ACCOUNT.KIND_SOURCE,
};

export const formatFileSize = (bytes: number | null): string =>
	match(bytes)
		.with(null, (): string => ACCOUNT.FILE_SIZE_UNKNOWN)
		.when(
			(size: number | null): boolean => size !== null && size < MEGABYTE,
			(size: number): string =>
				ACCOUNT.FILE_SIZE_KB(String(Math.max(1, Math.round(size / KILOBYTE)))),
		)
		.otherwise((size: number): string =>
			ACCOUNT.FILE_SIZE_MB((size / MEGABYTE).toFixed(MEGABYTE_DECIMALS)),
		);
