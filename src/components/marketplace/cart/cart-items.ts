import { A, pipe } from "@mobily/ts-belt";
import { z } from "zod";
import { ORDER_LIMIT } from "@/lib/marketplace/constants/pricing";
import {
	LICENSE_TIER,
	PRODUCT_LIMIT,
	PURCHASE_OPTION,
} from "@/lib/marketplace/constants/product";

export const cartItemSchema = z.object({
	slug: z.string().trim().min(1).max(PRODUCT_LIMIT.SLUG_MAX),
	option: z.enum(PURCHASE_OPTION),
	license: z.enum(LICENSE_TIER),
	quantity: z.number().int().min(1).max(ORDER_LIMIT.MAX_QUANTITY),
});

export type TMarketplaceCartItem = z.infer<typeof cartItemSchema>;

export type TMarketplaceCartPatch = Partial<
	Pick<TMarketplaceCartItem, "option" | "license" | "quantity">
>;

export const cartSchema = z.array(cartItemSchema).max(ORDER_LIMIT.MAX_ITEMS);

export type TMarketplaceCartItems = readonly TMarketplaceCartItem[];

const KEY_SEPARATOR = "|";

const itemKey = (item: TMarketplaceCartItem): string =>
	[item.slug, item.option, item.license].join(KEY_SEPARATOR);

const clampQuantity = (quantity: number): number =>
	Math.min(ORDER_LIMIT.MAX_QUANTITY, Math.max(1, Math.trunc(quantity)));

export const mergeCartItems = (
	items: TMarketplaceCartItems,
): TMarketplaceCartItems =>
	pipe(
		A.reduce(
			items,
			[] as readonly TMarketplaceCartItem[],
			(
				merged: readonly TMarketplaceCartItem[],
				item: TMarketplaceCartItem,
			): readonly TMarketplaceCartItem[] =>
				A.some(
					merged,
					(entry: TMarketplaceCartItem): boolean =>
						itemKey(entry) === itemKey(item),
				)
					? A.map(
							merged,
							(entry: TMarketplaceCartItem): TMarketplaceCartItem =>
								itemKey(entry) === itemKey(item)
									? {
											...entry,
											quantity: clampQuantity(entry.quantity + item.quantity),
										}
									: entry,
						)
					: A.append(merged, {
							...item,
							quantity: clampQuantity(item.quantity),
						}),
		),
		A.take(ORDER_LIMIT.MAX_ITEMS),
	);

export const addCartItem = (
	items: TMarketplaceCartItems,
	item: TMarketplaceCartItem,
): TMarketplaceCartItems => mergeCartItems(A.append(items, item));

export const updateCartItem = (
	items: TMarketplaceCartItems,
	index: number,
	patch: TMarketplaceCartPatch,
): TMarketplaceCartItems =>
	mergeCartItems(
		A.mapWithIndex(
			items,
			(position: number, item: TMarketplaceCartItem): TMarketplaceCartItem =>
				position === index ? { ...item, ...patch } : item,
		),
	);

export const removeCartItem = (
	items: TMarketplaceCartItems,
	index: number,
): TMarketplaceCartItems => A.removeAt(items, index);

export const cartCount = (items: TMarketplaceCartItems): number =>
	A.reduce(
		items,
		0,
		(count: number, item: TMarketplaceCartItem): number =>
			count + item.quantity,
	);

export const parseCart = (raw: string | null): TMarketplaceCartItems => {
	if (raw === null) {
		return [];
	}
	try {
		const parsed = cartSchema.safeParse(JSON.parse(raw));
		return parsed.success ? mergeCartItems(parsed.data) : [];
	} catch {
		return [];
	}
};
