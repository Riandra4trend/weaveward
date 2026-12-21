import type {
	TDiscountInputValues,
	TMarketplaceDiscount,
} from "@/lib/marketplace";
import { DISCOUNT_KIND, type TDiscountKind } from "@/lib/marketplace/constants";
import {
	DISCOUNT_REJECTION,
	discountRejection,
	type TDiscountRejection,
} from "@/lib/marketplace/pricing";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import { match } from "ts-pattern";
import { PILL_TONE, type TPillTone } from "../../_constants/tone";
import { fillTemplate, formatIdr, formatNumber } from "../../_utils/format";
import { hrefWith } from "../../_utils/search-params";
import {
	DISCOUNT_EDIT_PARAM,
	DISCOUNT_FORM_ID,
	DISCOUNT_STATE,
	PERCENT_SCALE,
	type TDiscountState,
} from "../_constants/discount";

const DM = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.DISCOUNTS;
const HASH = "#";

export const discountState = (
	discount: TMarketplaceDiscount,
	now: number,
): TDiscountState =>
	match(discountRejection(discount, discount.minSubtotalIdr, now))
		.with(
			DISCOUNT_REJECTION.INACTIVE,
			(): TDiscountState => DISCOUNT_STATE.INACTIVE,
		)
		.with(
			DISCOUNT_REJECTION.NOT_STARTED,
			(): TDiscountState => DISCOUNT_STATE.SCHEDULED,
		)
		.with(
			DISCOUNT_REJECTION.EXPIRED,
			(): TDiscountState => DISCOUNT_STATE.EXPIRED,
		)
		.with(
			DISCOUNT_REJECTION.EXHAUSTED,
			(): TDiscountState => DISCOUNT_STATE.EXHAUSTED,
		)
		.with(
			DISCOUNT_REJECTION.BELOW_MINIMUM,
			null,
			(_: TDiscountRejection | null): TDiscountState => DISCOUNT_STATE.ACTIVE,
		)
		.exhaustive();

export const discountStateLabel = (state: TDiscountState): string =>
	match(state)
		.with(DISCOUNT_STATE.ACTIVE, (): string => DM.STATE_ACTIVE)
		.with(DISCOUNT_STATE.SCHEDULED, (): string => DM.STATE_SCHEDULED)
		.with(DISCOUNT_STATE.EXPIRED, (): string => DM.STATE_EXPIRED)
		.with(DISCOUNT_STATE.EXHAUSTED, (): string => DM.STATE_EXHAUSTED)
		.with(DISCOUNT_STATE.INACTIVE, (): string => DM.STATE_INACTIVE)
		.exhaustive();

export const discountStateTone = (state: TDiscountState): TPillTone =>
	match(state)
		.with(DISCOUNT_STATE.ACTIVE, (): TPillTone => PILL_TONE.SUCCESS)
		.with(DISCOUNT_STATE.SCHEDULED, (): TPillTone => PILL_TONE.INFO)
		.with(DISCOUNT_STATE.EXPIRED, (): TPillTone => PILL_TONE.NEUTRAL)
		.with(DISCOUNT_STATE.EXHAUSTED, (): TPillTone => PILL_TONE.WARNING)
		.with(DISCOUNT_STATE.INACTIVE, (): TPillTone => PILL_TONE.NEUTRAL)
		.exhaustive();

export const discountKindLabel = (kind: TDiscountKind): string =>
	match(kind)
		.with(DISCOUNT_KIND.PERCENT, (): string => DM.KIND_PERCENT)
		.with(DISCOUNT_KIND.FIXED, (): string => DM.KIND_FIXED)
		.exhaustive();

export const discountValueText = (discount: TMarketplaceDiscount): string =>
	match(discount.kind)
		.with(DISCOUNT_KIND.PERCENT, (): string =>
			fillTemplate(DM.PERCENT_VALUE, {
				value: formatNumber(discount.value / PERCENT_SCALE),
			}),
		)
		.with(DISCOUNT_KIND.FIXED, (): string => formatIdr(discount.value))
		.exhaustive();

export const redemptionText = (discount: TMarketplaceDiscount): string =>
	fillTemplate(DM.REDEMPTION_COUNT, {
		used: formatNumber(discount.redemptions),
		cap:
			discount.maxRedemptions === null
				? DM.UNLIMITED
				: formatNumber(discount.maxRedemptions),
	});

export const discountsPath = (): string =>
	adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.DISCOUNTS);

export const discountEditHref = (id: string): string =>
	`${hrefWith(discountsPath(), {}, { [DISCOUNT_EDIT_PARAM]: id })}${HASH}${DISCOUNT_FORM_ID}`;

export const discountInputOf = (
	discount: TMarketplaceDiscount,
	active: boolean,
): TDiscountInputValues => ({
	code: discount.code,
	description: discount.description,
	kind: discount.kind,
	value: discount.value,
	minSubtotalIdr: discount.minSubtotalIdr,
	maxRedemptions: discount.maxRedemptions,
	startsAt: discount.startsAt,
	endsAt: discount.endsAt,
	active,
});
