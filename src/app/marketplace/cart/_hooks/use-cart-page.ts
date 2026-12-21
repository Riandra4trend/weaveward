"use client";

import { A } from "@mobily/ts-belt";
import {
	type TMarketplaceCart,
	useMarketplaceCart,
} from "@/components/marketplace/cart/use-marketplace-cart";
import { marketplaceCheckoutPath } from "@/shared/marketplace-routes";
import { type TCartQuoteState, useCartQuote } from "./use-cart-quote";
import { type TDiscountCodeState, useDiscountCode } from "./use-discount-code";
import { useHydrated } from "./use-hydrated";

export type TCartPage = {
	hydrated: boolean;
	empty: boolean;
	cart: TMarketplaceCart;
	pricing: TCartQuoteState;
	discount: TDiscountCodeState;
	checkoutHref: string;
	canContinue: boolean;
};

export const useCartPage = (): TCartPage => {
	const hydrated = useHydrated();
	const cart = useMarketplaceCart();
	const discount = useDiscountCode(cart.items, "");
	const pricing = useCartQuote(cart.items, discount.applied, hydrated);
	const appliedCode = pricing.quote?.discount?.code ?? null;
	return {
		hydrated,
		empty: hydrated && A.isEmpty(cart.items),
		cart,
		pricing,
		discount,
		checkoutHref: marketplaceCheckoutPath(appliedCode),
		canContinue: pricing.quote?.ready === true && !pricing.loading,
	};
};
