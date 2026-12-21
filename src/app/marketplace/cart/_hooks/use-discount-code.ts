"use client";

import { useCallback, useState } from "react";
import type { TMarketplaceCartItems } from "@/components/marketplace/cart/cart-items";
import type { TCartQuote } from "@/lib/marketplace/checkout/quote";
import { CHECKOUT_FIELD } from "@/lib/marketplace/checkout/schema";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";
import { postJson, type TApiResult } from "../_utils/post-json";

export type TDiscountCodeState = {
	input: string;
	applied: string;
	pending: boolean;
	error: string | null;
	setInput: (value: string) => void;
	apply: () => void;
	clear: () => void;
};

export const useDiscountCode = (
	items: TMarketplaceCartItems,
	initialCode: string,
): TDiscountCodeState => {
	const [input, setInputValue] = useState<string>(initialCode);
	const [applied, setApplied] = useState<string>(initialCode);
	const [pending, setPending] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const setInput = useCallback((value: string): void => {
		setInputValue(value);
		setError(null);
	}, []);
	const apply = useCallback((): void => {
		const code = input.trim();
		if (code === "" || pending) {
			return;
		}
		setPending(true);
		void postJson<TCartQuote>(
			MARKETPLACE_API_ROUTE.DISCOUNT_VALIDATE,
			{ [CHECKOUT_FIELD.ITEMS]: items, [CHECKOUT_FIELD.DISCOUNT_CODE]: code },
			MARKETPLACE_MESSAGE.CART.DISCOUNT_FAILED,
		).then((result: TApiResult<TCartQuote>): void => {
			setPending(false);
			if (result.ok) {
				setApplied(result.data.discount?.code ?? code);
				setInputValue(result.data.discount?.code ?? code);
				setError(null);
				return;
			}
			setError(
				result.error.fields[CHECKOUT_FIELD.DISCOUNT_CODE] ??
					result.error.message,
			);
		});
	}, [input, items, pending]);
	const clear = useCallback((): void => {
		setApplied("");
		setInputValue("");
		setError(null);
	}, []);
	return { input, applied, pending, error, setInput, apply, clear };
};
