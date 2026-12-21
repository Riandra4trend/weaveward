"use client";

import { A } from "@mobily/ts-belt";
import { useCallback, useEffect, useState } from "react";
import type { TMarketplaceCartItems } from "@/components/marketplace/cart/cart-items";
import type { TCartQuote } from "@/lib/marketplace/checkout/quote";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";
import { postJson, type TApiResult } from "../_utils/post-json";

export type TCartQuoteState = {
	quote: TCartQuote | null;
	loading: boolean;
	error: string | null;
	retry: () => void;
};

const QUOTE_DEBOUNCE_MS = 200;

export const useCartQuote = (
	items: TMarketplaceCartItems,
	discountCode: string,
	enabled: boolean,
): TCartQuoteState => {
	const [quote, setQuote] = useState<TCartQuote | null>(null);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [attempt, setAttempt] = useState<number>(0);
	const retry = useCallback((): void => {
		setAttempt((value: number): number => value + 1);
	}, []);
	const itemsKey = JSON.stringify(items);
	useEffect((): (() => void) | undefined => {
		if (!enabled || A.isEmpty(items)) {
			setQuote(null);
			setLoading(false);
			return undefined;
		}
		const controller = new AbortController();
		setLoading(true);
		const timer = setTimeout((): void => {
			void postJson<TCartQuote>(
				MARKETPLACE_API_ROUTE.QUOTE,
				{ items, discountCode },
				MARKETPLACE_MESSAGE.CART.QUOTE_FAILED,
				controller.signal,
			).then((result: TApiResult<TCartQuote>): void => {
				if (controller.signal.aborted) {
					return;
				}
				setLoading(false);
				setError(result.ok ? null : result.error.message);
				if (result.ok) {
					setQuote(result.data);
				}
			});
		}, QUOTE_DEBOUNCE_MS);
		return (): void => {
			clearTimeout(timer);
			controller.abort();
		};
	}, [itemsKey, discountCode, enabled, attempt]);
	return { quote, loading, error, retry };
};
