export const DISCOUNT_EDIT_PARAM = "edit";

export const DISCOUNT_FORM_ID = "discount-form";

export const PERCENT_SCALE = 100;

export const DISCOUNT_STATE = {
	ACTIVE: "active",
	SCHEDULED: "scheduled",
	EXPIRED: "expired",
	EXHAUSTED: "exhausted",
	INACTIVE: "inactive",
} as const;

export type TDiscountState =
	(typeof DISCOUNT_STATE)[keyof typeof DISCOUNT_STATE];
