"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
	addCartItem,
	cartCount,
	removeCartItem,
	type TMarketplaceCartItem,
	type TMarketplaceCartItems,
	type TMarketplaceCartPatch,
	updateCartItem,
} from "./cart-items";
import { readCart, serverCart, subscribeCart, writeCart } from "./cart-store";

export type TMarketplaceCart = {
	items: TMarketplaceCartItems;
	count: number;
	add: (item: TMarketplaceCartItem) => void;
	update: (index: number, patch: TMarketplaceCartPatch) => void;
	remove: (index: number) => void;
	clear: () => void;
};

export const useMarketplaceCart = (): TMarketplaceCart => {
	const items = useSyncExternalStore(subscribeCart, readCart, serverCart);
	const add = useCallback((item: TMarketplaceCartItem): void => {
		writeCart(addCartItem(readCart(), item));
	}, []);
	const update = useCallback(
		(index: number, patch: TMarketplaceCartPatch): void => {
			writeCart(updateCartItem(readCart(), index, patch));
		},
		[],
	);
	const remove = useCallback((index: number): void => {
		writeCart(removeCartItem(readCart(), index));
	}, []);
	const clear = useCallback((): void => {
		writeCart([]);
	}, []);
	return useMemo(
		(): TMarketplaceCart => ({
			items,
			count: cartCount(items),
			add,
			update,
			remove,
			clear,
		}),
		[items, add, update, remove, clear],
	);
};
