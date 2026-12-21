"use client";

import { A } from "@mobily/ts-belt";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { useMarketplaceCart } from "@/components/marketplace/cart/use-marketplace-cart";
import type {
	TOrderView,
	TOrderViewItem,
} from "@/lib/marketplace/checkout/order-view";
import type { TSnapClientConfig } from "@/lib/marketplace/payments/config";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { openSnap } from "../../../checkout/_utils/snap";

export type TOrderActions = {
	opening: boolean;
	error: string | null;
	payNow: () => void;
	startNewCheckout: () => void;
};

export const useOrderActions = (
	order: TOrderView,
	snap: TSnapClientConfig,
	onPaymentWindowClosed: () => void,
): TOrderActions => {
	const router = useRouter();
	const cart = useMarketplaceCart();
	const [opening, setOpening] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const payNow = useCallback((): void => {
		if (order.snapToken === null) {
			return;
		}
		setOpening(true);
		setError(null);
		openSnap(snap, order.snapToken, (): void => {
			setOpening(false);
			onPaymentWindowClosed();
		}).catch((): void => {
			setOpening(false);
			setError(MARKETPLACE_MESSAGE.RECEIPT.SNAP_FAILED);
		});
	}, [order.snapToken, snap, onPaymentWindowClosed]);
	const startNewCheckout = useCallback((): void => {
		A.forEach(order.items, (item: TOrderViewItem): void =>
			cart.add({
				slug: item.productSlug,
				option: item.option,
				license: item.licenseTier,
				quantity: item.quantity,
			}),
		);
		router.push(MARKETPLACE_PATH.CHECKOUT);
	}, [cart, order.items, router]);
	return { opening, error, payNow, startNewCheckout };
};
