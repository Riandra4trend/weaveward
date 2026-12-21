import { A, D, pipe, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import type {
	TDiscountInputValues,
	TMarketplaceDiscount,
} from "@/lib/marketplace";
import {
	BASIS_POINTS,
	DISCOUNT_KIND,
	type TDiscountKind,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fromDateInput, toDateInput } from "../../_utils/format";
import { PERCENT_SCALE } from "../_constants/discount";

const DM = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.DISCOUNTS;
const WINDOW_INVALID = MARKETPLACE_MESSAGE.ADMIN_ERROR.DISCOUNT_WINDOW_INVALID;
const CODE_PATTERN = /^[A-Za-z0-9_-]{1,40}$/;
const DECIMAL_PATTERN = /^\d+(?:\.\d+)?$/;
const WHOLE_PATTERN = /^\d+$/;
const RADIX = 10;
const BASIS_POINTS_PER_PERCENT = BASIS_POINTS / PERCENT_SCALE;

export type TDiscountDraft = {
	code: string;
	description: string;
	kind: TDiscountKind;
	value: string;
	minSubtotalIdr: string;
	maxRedemptions: string;
	startsAt: string;
	endsAt: string;
	active: boolean;
};

export type TDiscountField = keyof TDiscountDraft;

export type TDiscountTextField = Exclude<TDiscountField, "kind" | "active">;

export const DISCOUNT_FIELD = {
	CODE: "code",
	DESCRIPTION: "description",
	VALUE: "value",
	MIN_SUBTOTAL: "minSubtotalIdr",
	MAX_REDEMPTIONS: "maxRedemptions",
	STARTS_AT: "startsAt",
	ENDS_AT: "endsAt",
} as const satisfies Record<string, TDiscountTextField>;

export type TDiscountErrors = Partial<Record<string, string>>;

export const EMPTY_DISCOUNT_DRAFT: TDiscountDraft = {
	code: "",
	description: "",
	kind: DISCOUNT_KIND.PERCENT,
	value: "",
	minSubtotalIdr: "0",
	maxRedemptions: "",
	startsAt: "",
	endsAt: "",
	active: true,
};

export const draftFromDiscount = (
	discount: TMarketplaceDiscount,
): TDiscountDraft => ({
	code: discount.code,
	description: discount.description,
	kind: discount.kind,
	value: String(
		discount.kind === DISCOUNT_KIND.PERCENT
			? discount.value / BASIS_POINTS_PER_PERCENT
			: discount.value,
	),
	minSubtotalIdr: String(discount.minSubtotalIdr),
	maxRedemptions:
		discount.maxRedemptions === null ? "" : String(discount.maxRedemptions),
	startsAt: toDateInput(discount.startsAt),
	endsAt: toDateInput(discount.endsAt),
	active: discount.active,
});

const wholeOrNull = (value: string): number | null =>
	WHOLE_PATTERN.test(S.trim(value))
		? Number.parseInt(S.trim(value), RADIX)
		: null;

const discountValue = (draft: TDiscountDraft): number | null =>
	match(draft.kind)
		.with(DISCOUNT_KIND.PERCENT, (): number | null => {
			const trimmed = S.trim(draft.value);
			const basisPoints = DECIMAL_PATTERN.test(trimmed)
				? Math.round(Number.parseFloat(trimmed) * BASIS_POINTS_PER_PERCENT)
				: 0;
			return basisPoints > 0 && basisPoints <= BASIS_POINTS
				? basisPoints
				: null;
		})
		.with(DISCOUNT_KIND.FIXED, (): number | null => {
			const amount = wholeOrNull(draft.value);
			return amount !== null && amount > 0 ? amount : null;
		})
		.exhaustive();

const dateError = (value: string): string =>
	S.isEmpty(value) || fromDateInput(value) !== null ? "" : DM.DATE_INVALID;

const valueError = (draft: TDiscountDraft): string =>
	discountValue(draft) !== null
		? ""
		: match(draft.kind)
				.with(DISCOUNT_KIND.PERCENT, (): string => DM.PERCENT_INVALID)
				.with(DISCOUNT_KIND.FIXED, (): string => DM.AMOUNT_INVALID)
				.exhaustive();

const windowError = (draft: TDiscountDraft): string => {
	const startsAt = fromDateInput(draft.startsAt);
	const endsAt = fromDateInput(draft.endsAt);
	return startsAt !== null && endsAt !== null && endsAt <= startsAt
		? WINDOW_INVALID
		: dateError(draft.endsAt);
};

export const discountErrors = (draft: TDiscountDraft): TDiscountErrors => {
	const maxRedemptions = wholeOrNull(draft.maxRedemptions);
	return pipe(
		{
			code: CODE_PATTERN.test(S.trim(draft.code)) ? "" : DM.CODE_INVALID,
			value: valueError(draft),
			minSubtotalIdr:
				wholeOrNull(draft.minSubtotalIdr) === null
					? DM.MIN_SUBTOTAL_INVALID
					: "",
			maxRedemptions:
				S.isEmpty(S.trim(draft.maxRedemptions)) ||
				(maxRedemptions !== null && maxRedemptions > 0)
					? ""
					: DM.MAX_REDEMPTIONS_INVALID,
			startsAt: dateError(draft.startsAt),
			endsAt: windowError(draft),
		},
		D.filter(S.isNotEmpty),
	);
};

export const hasDiscountErrors = (errors: TDiscountErrors): boolean =>
	A.isNotEmpty(D.keys(errors));

export const discountBody = (draft: TDiscountDraft): TDiscountInputValues => ({
	code: S.toUpperCase(S.trim(draft.code)),
	description: S.trim(draft.description),
	kind: draft.kind,
	value: discountValue(draft) ?? 0,
	minSubtotalIdr: wholeOrNull(draft.minSubtotalIdr) ?? 0,
	maxRedemptions: wholeOrNull(draft.maxRedemptions),
	startsAt: fromDateInput(draft.startsAt),
	endsAt: fromDateInput(draft.endsAt),
	active: draft.active,
});
