import { MARKETPLACE_COOKIE } from "@/lib/marketplace/constants/runtime";
import { parseCart, type TMarketplaceCartItems } from "./cart-items";

export const CART_EVENT = {
	STORAGE: "storage",
	CHANGE: "weaveward-mp-cart-change",
} as const;

const EMPTY_CART: TMarketplaceCartItems = [];

let cachedRaw: string | null = null;
let cachedItems: TMarketplaceCartItems = EMPTY_CART;

const readRaw = (): string | null => {
	try {
		return window.localStorage.getItem(MARKETPLACE_COOKIE.CART);
	} catch {
		return null;
	}
};

export const readCart = (): TMarketplaceCartItems => {
	const raw = readRaw();
	if (raw !== cachedRaw) {
		cachedRaw = raw;
		cachedItems = raw === null ? EMPTY_CART : parseCart(raw);
	}
	return cachedItems;
};

export const serverCart = (): TMarketplaceCartItems => EMPTY_CART;

export const writeCart = (items: TMarketplaceCartItems): void => {
	try {
		if (items.length === 0) {
			window.localStorage.removeItem(MARKETPLACE_COOKIE.CART);
		} else {
			window.localStorage.setItem(
				MARKETPLACE_COOKIE.CART,
				JSON.stringify(items),
			);
		}
	} catch {
		cachedRaw = null;
		cachedItems = items;
	}
	window.dispatchEvent(new Event(CART_EVENT.CHANGE));
};

export const subscribeCart = (listener: () => void): (() => void) => {
	const onStorage = (event: StorageEvent): void => {
		if (event.key === null || event.key === MARKETPLACE_COOKIE.CART) {
			listener();
		}
	};
	window.addEventListener(CART_EVENT.STORAGE, onStorage);
	window.addEventListener(CART_EVENT.CHANGE, listener);
	return (): void => {
		window.removeEventListener(CART_EVENT.STORAGE, onStorage);
		window.removeEventListener(CART_EVENT.CHANGE, listener);
	};
};
