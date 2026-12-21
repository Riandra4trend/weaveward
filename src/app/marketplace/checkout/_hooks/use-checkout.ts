"use client";

import { A } from "@mobily/ts-belt";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import {
	type TMarketplaceCart,
	useMarketplaceCart,
} from "@/components/marketplace/cart/use-marketplace-cart";
import { CHECKOUT_FIELD } from "@/lib/marketplace/checkout/schema";
import type { TCheckoutResult } from "@/lib/marketplace/checkout/start-checkout";
import type { TSnapClientConfig } from "@/lib/marketplace/payments/config";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_API_ROUTE,
	marketplaceOrderPath,
	withOrderAccess,
} from "@/shared/marketplace-routes";
import {
	type TCartQuoteState,
	useCartQuote,
} from "../../cart/_hooks/use-cart-quote";
import {
	type TDiscountCodeState,
	useDiscountCode,
} from "../../cart/_hooks/use-discount-code";
import { useHydrated } from "../../cart/_hooks/use-hydrated";
import { postJson, type TApiResult } from "../../cart/_utils/post-json";
import { openSnap } from "../_utils/snap";
import {
	type TCheckoutCustomer,
	type TCheckoutFieldErrors,
	type TCheckoutForm,
	useCheckoutForm,
} from "./use-checkout-form";

export type TCheckout = {
	hydrated: boolean;
	empty: boolean;
	cart: TMarketplaceCart;
	form: TCheckoutForm;
	pricing: TCartQuoteState;
	discount: TDiscountCodeState;
	submitting: boolean;
	error: string | null;
	canPay: boolean;
	submit: () => void;
};

const COPY = MARKETPLACE_MESSAGE.CHECKOUT;

export const useCheckout = (
	customer: TCheckoutCustomer | null,
	snap: TSnapClientConfig,
	initialDiscount: string,
): TCheckout => {
	const router = useRouter();
	const hydrated = useHydrated();
	const cart = useMarketplaceCart();
	const form = useCheckoutForm(customer);
	const discount = useDiscountCode(cart.items, initialDiscount);
	const pricing = useCartQuote(cart.items, discount.applied, hydrated);
	const [submitting, setSubmitting] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const canPay =
		pricing.quote?.ready === true && !pricing.loading && !submitting;
	const finish = useCallback(
		(result: TCheckoutResult): void => {
			const orderPath = withOrderAccess(
				marketplaceOrderPath(result.orderNumber),
				result.accessToken,
			);
			const goToOrder = (): void => {
				cart.clear();
				router.push(orderPath);
			};
			if (result.snapToken === null) {
				goToOrder();
				return;
			}
			openSnap(snap, result.snapToken, goToOrder).catch((): void => {
				setError(COPY.SNAP_UNAVAILABLE);
				goToOrder();
			});
		},
		[cart, router, snap],
	);
	const submit = useCallback((): void => {
		if (!canPay || !form.validate()) {
			setError(canPay ? COPY.FIX_ERRORS : null);
			return;
		}
		setSubmitting(true);
		setError(null);
		void postJson<TCheckoutResult>(
			MARKETPLACE_API_ROUTE.CHECKOUT,
			{
				[CHECKOUT_FIELD.EMAIL]: customer ? undefined : form.email.trim(),
				[CHECKOUT_FIELD.NAME]: form.name.trim(),
				[CHECKOUT_FIELD.ITEMS]: [...cart.items],
				[CHECKOUT_FIELD.DISCOUNT_CODE]: pricing.quote?.discount?.code ?? null,
				[CHECKOUT_FIELD.PAYMENT_METHOD]: form.method,
				[CHECKOUT_FIELD.LICENSE_ACCEPTED]: form.licenseAccepted,
			},
			COPY.FAILED,
		).then((result: TApiResult<TCheckoutResult>): void => {
			if (result.ok) {
				finish(result.data);
				return;
			}
			setSubmitting(false);
			setError(result.error.message);
			form.setErrors(result.error.fields as TCheckoutFieldErrors);
		});
	}, [canPay, cart.items, customer, finish, form, pricing.quote]);
	return {
		hydrated,
		empty: hydrated && A.isEmpty(cart.items),
		cart,
		form,
		pricing,
		discount,
		submitting,
		error,
		canPay,
		submit,
	};
};
