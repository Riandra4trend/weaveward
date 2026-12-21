import { A, O } from "@mobily/ts-belt";
import type { TMarketplaceCartItem } from "@/components/marketplace/cart/cart-items";
import type { TQuoteLine } from "@/lib/marketplace/checkout/price-cart";
import type { TCartQuote } from "@/lib/marketplace/checkout/quote";

export const quoteLineFor = (
	quote: TCartQuote | null,
	item: TMarketplaceCartItem,
): TQuoteLine | null =>
	quote
		? O.toNullable(
				A.find(
					quote.lines,
					(line: TQuoteLine): boolean =>
						line.slug === item.slug &&
						line.option === item.option &&
						line.license === item.license,
				),
			)
		: null;
