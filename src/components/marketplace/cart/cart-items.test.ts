import { describe, expect, it } from "vitest";
import { ORDER_LIMIT } from "@/lib/marketplace/constants/pricing";
import {
	LICENSE_TIER,
	PURCHASE_OPTION,
} from "@/lib/marketplace/constants/product";
import {
	addCartItem,
	cartCount,
	parseCart,
	removeCartItem,
	type TMarketplaceCartItem,
	updateCartItem,
} from "./cart-items";

const item: TMarketplaceCartItem = {
	slug: "kopi-house",
	option: PURCHASE_OPTION.DESIGN,
	license: LICENSE_TIER.PERSONAL,
	quantity: 1,
};

describe("cart items", () => {
	it("merges the same product, option and license", () => {
		const cart = addCartItem(addCartItem([], item), item);
		expect(cart).toEqual([{ ...item, quantity: 2 }]);
		expect(cartCount(cart)).toBe(2);
	});

	it("keeps different licenses as separate lines", () => {
		const cart = addCartItem([item], {
			...item,
			license: LICENSE_TIER.AGENCY,
		});
		expect(cart).toHaveLength(2);
	});

	it("caps the quantity", () => {
		const cart = addCartItem([item], {
			...item,
			quantity: ORDER_LIMIT.MAX_QUANTITY,
		});
		expect(cart[0]?.quantity).toBe(ORDER_LIMIT.MAX_QUANTITY);
	});

	it("merges lines that become identical after an update", () => {
		const cart = updateCartItem(
			[item, { ...item, license: LICENSE_TIER.COMMERCIAL }],
			1,
			{ license: LICENSE_TIER.PERSONAL },
		);
		expect(cart).toEqual([{ ...item, quantity: 2 }]);
	});

	it("removes by index", () => {
		const other = { ...item, slug: "other" };
		expect(removeCartItem([item, other], 0)).toEqual([other]);
	});

	it("parses stored carts defensively", () => {
		expect(parseCart(null)).toEqual([]);
		expect(parseCart("not json")).toEqual([]);
		expect(parseCart(JSON.stringify([{ ...item, option: "nope" }]))).toEqual(
			[],
		);
		expect(parseCart(JSON.stringify([item, item]))).toEqual([
			{ ...item, quantity: 2 },
		]);
	});
});
