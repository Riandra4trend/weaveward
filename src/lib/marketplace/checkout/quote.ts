import { A, O } from "@mobily/ts-belt";
import type { TMarketplaceCartItems } from "@/components/marketplace/cart/cart-items";
import { isAppError } from "@/lib/http";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceInvalid } from "../errors";
import { orderTotals, type TOrderTotals } from "../pricing";
import { validateDiscountCode } from "../repository/discounts";
import { discountCodeSchema } from "../schema/commerce";
import type { TMarketplaceDiscount } from "../schema/commerce";
import type { TOrderItemInput } from "../schema/order";
import { priceCartLines, type TQuoteLine } from "./price-cart";
import {
	CHECKOUT_FIELD,
	type TDiscountCheckInput,
	type TQuoteInput,
} from "./schema";

export type TQuoteDiscount = {
	code: string;
	description: string;
	amountIdr: number;
};

export type TCartQuote = TOrderTotals & {
	lines: TQuoteLine[];
	discount: TQuoteDiscount | null;
	discountError: string | null;
	ready: boolean;
};

export type TPricedOrder = TOrderTotals & {
	lines: TQuoteLine[];
	items: TOrderItemInput[];
	discountCode: string | null;
};

type TDiscountLookup = {
	discount: TMarketplaceDiscount | null;
	error: string | null;
};

const purchasableLines = (lines: readonly TQuoteLine[]): TQuoteLine[] => [
	...A.filter(lines, (line: TQuoteLine): boolean => line.issue === null),
];

const lookupDiscount = async (
	db: TMarketplaceDatabase,
	rawCode: string,
	subtotalIdr: number,
	now: number,
): Promise<TDiscountLookup> => {
	if (rawCode === "") {
		return { discount: null, error: null };
	}
	const code = discountCodeSchema.safeParse(rawCode);
	if (!code.success) {
		return {
			discount: null,
			error: MARKETPLACE_MESSAGE.ERROR.DISCOUNT_NOT_FOUND,
		};
	}
	try {
		return {
			discount: await validateDiscountCode(db, code.data, subtotalIdr, now),
			error: null,
		};
	} catch (error) {
		if (isAppError(error)) {
			return { discount: null, error: error.message };
		}
		throw error;
	}
};

export const quoteCart = async (
	db: TMarketplaceDatabase,
	input: TQuoteInput,
	now: number,
): Promise<TCartQuote> => {
	const lines = await priceCartLines(db, input.items);
	const valid = purchasableLines(lines);
	const base = orderTotals(valid, null);
	const lookup = await lookupDiscount(
		db,
		input.discountCode,
		base.subtotalIdr,
		now,
	);
	const totals = orderTotals(valid, lookup.discount);
	return {
		...totals,
		lines,
		discount: lookup.discount
			? {
					code: lookup.discount.code,
					description: lookup.discount.description,
					amountIdr: totals.discountIdr,
				}
			: null,
		discountError: lookup.error,
		ready: A.isNotEmpty(lines) && A.length(valid) === A.length(lines),
	};
};

export const quoteWithDiscount = async (
	db: TMarketplaceDatabase,
	input: TDiscountCheckInput,
	now: number,
): Promise<TCartQuote> => {
	const quote = await quoteCart(db, input, now);
	if (quote.discountError !== null) {
		throw marketplaceInvalid(quote.discountError, {
			[CHECKOUT_FIELD.DISCOUNT_CODE]: quote.discountError,
		});
	}
	return quote;
};

const orderItem = (line: TQuoteLine): TOrderItemInput => ({
	productId: line.productId ?? "",
	productSlug: line.slug,
	productName: line.productName,
	option: line.option,
	licenseTier: line.license,
	licenseName: line.licenseName,
	multiplierBp: line.multiplierBp,
	basePriceIdr: line.basePriceIdr,
	unitPriceIdr: line.unitPriceIdr,
	quantity: line.quantity,
	lineTotalIdr: line.lineTotalIdr,
});

export const priceOrder = async (
	db: TMarketplaceDatabase,
	items: TMarketplaceCartItems,
	discountCode: string | null,
	now: number,
): Promise<TPricedOrder> => {
	const lines = await priceCartLines(db, items);
	const blocked = O.toNullable(
		A.find(lines, (line: TQuoteLine): boolean => line.issue !== null),
	);
	if (blocked !== null || A.isEmpty(lines)) {
		const message = blocked?.issue ?? MARKETPLACE_MESSAGE.ERROR.CART_EMPTY;
		throw marketplaceInvalid(message, { [CHECKOUT_FIELD.ITEMS]: message });
	}
	const base = orderTotals(lines, null);
	const discount =
		discountCode === null
			? null
			: await validateDiscountCode(db, discountCode, base.subtotalIdr, now);
	return {
		...orderTotals(lines, discount),
		lines,
		items: [...A.map(lines, orderItem)],
		discountCode: discount?.code ?? null,
	};
};
