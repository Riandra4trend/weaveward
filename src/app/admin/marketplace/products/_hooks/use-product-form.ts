"use client";

import { useCallback, useMemo, useReducer } from "react";
import type { TPurchaseOption } from "@/lib/marketplace/constants";
import { useUnsavedWarning } from "../../../_hooks/use-unsaved-warning";
import type { TProductFormValues } from "../_utils/product-form";
import {
	PRODUCT_FORM_ACTION,
	productFormReducer,
} from "../_utils/product-form-reducer";

export type TProductForm = {
	values: TProductFormValues;
	dirty: boolean;
	update: (patch: Partial<TProductFormValues>) => void;
	setPrice: (option: TPurchaseOption, amount: string) => void;
	reset: (values: TProductFormValues) => void;
};

export const useProductForm = (initial: TProductFormValues): TProductForm => {
	const [state, dispatch] = useReducer(productFormReducer, {
		baseline: initial,
		values: initial,
	});
	const dirty = useMemo(
		(): boolean =>
			JSON.stringify(state.values) !== JSON.stringify(state.baseline),
		[state],
	);
	useUnsavedWarning(dirty);
	const update = useCallback(
		(patch: Partial<TProductFormValues>): void =>
			dispatch({ type: PRODUCT_FORM_ACTION.UPDATE, patch }),
		[],
	);
	const setPrice = useCallback(
		(option: TPurchaseOption, amount: string): void =>
			dispatch({ type: PRODUCT_FORM_ACTION.SET_PRICE, option, amount }),
		[],
	);
	const reset = useCallback(
		(values: TProductFormValues): void =>
			dispatch({ type: PRODUCT_FORM_ACTION.RESET, values }),
		[],
	);
	return { values: state.values, dirty, update, setPrice, reset };
};
