import { match } from "ts-pattern";
import type { TPurchaseOption } from "@/lib/marketplace/constants";
import type { TProductFormValues } from "./product-form";

export const PRODUCT_FORM_ACTION = {
	UPDATE: "update",
	SET_PRICE: "set-price",
	RESET: "reset",
} as const;

export type TProductFormState = {
	baseline: TProductFormValues;
	values: TProductFormValues;
};

export type TProductFormAction =
	| {
			type: typeof PRODUCT_FORM_ACTION.UPDATE;
			patch: Partial<TProductFormValues>;
	  }
	| {
			type: typeof PRODUCT_FORM_ACTION.SET_PRICE;
			option: TPurchaseOption;
			amount: string;
	  }
	| { type: typeof PRODUCT_FORM_ACTION.RESET; values: TProductFormValues };

export const productFormReducer = (
	state: TProductFormState,
	action: TProductFormAction,
): TProductFormState =>
	match(action)
		.with(
			{ type: PRODUCT_FORM_ACTION.UPDATE },
			(update): TProductFormState => ({
				...state,
				values: { ...state.values, ...update.patch },
			}),
		)
		.with(
			{ type: PRODUCT_FORM_ACTION.SET_PRICE },
			(price): TProductFormState => ({
				...state,
				values: {
					...state.values,
					prices: { ...state.values.prices, [price.option]: price.amount },
				},
			}),
		)
		.with(
			{ type: PRODUCT_FORM_ACTION.RESET },
			(reset): TProductFormState => ({
				baseline: reset.values,
				values: reset.values,
			}),
		)
		.exhaustive();
