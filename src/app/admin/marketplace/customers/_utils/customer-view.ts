import type { TMarketplaceCustomerSummary } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PILL_TONE, type TPillTone } from "../../_constants/tone";
import { fillTemplate, formatDate, formatDateTime } from "../../_utils/format";

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;

export const CUSTOMER_PARAM = {
	SEARCH: "search",
	STATUS: "status",
} as const;

export const verifiedLabel = (customer: TMarketplaceCustomerSummary): string =>
	customer.emailVerifiedAt === null ? M.NOT_VERIFIED : M.VERIFIED;

export const verifiedTone = (
	customer: TMarketplaceCustomerSummary,
): TPillTone =>
	customer.emailVerifiedAt === null ? PILL_TONE.WARNING : PILL_TONE.SUCCESS;

export const verificationText = (
	customer: TMarketplaceCustomerSummary,
): string =>
	customer.emailVerifiedAt === null
		? M.NOT_VERIFIED
		: fillTemplate(M.VERIFIED_ON, {
				date: formatDate(customer.emailVerifiedAt),
			});

export const lastLoginText = (customer: TMarketplaceCustomerSummary): string =>
	customer.lastLoginAt === null
		? M.NEVER_SIGNED_IN
		: formatDateTime(customer.lastLoginAt);
