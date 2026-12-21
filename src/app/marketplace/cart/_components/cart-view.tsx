"use client";

import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceCartItem } from "@/components/marketplace/cart/cart-items";
import { useId } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { useCartPage } from "../_hooks/use-cart-page";
import { quoteLineFor } from "../_utils/quote-line";
import styles from "../cart.module.css";
import { CartEmpty } from "./cart-empty";
import { CartLine } from "./cart-line";
import { CartSummary } from "./cart-summary";

const COPY = MARKETPLACE_MESSAGE.CART;

export const CartView: FC = (): ReactElement => {
	const page = useCartPage();
	const summaryId = useId();
	if (!page.hydrated) {
		return <div className={styles.skeleton} aria-busy="true" />;
	}
	if (page.empty) {
		return (
			<CartEmpty
				title={COPY.EMPTY_TITLE}
				body={COPY.EMPTY_BODY}
				action={COPY.EMPTY_CTA}
			/>
		);
	}
	return (
		<div className={styles.layout}>
			<div className={styles.lines}>
				<p className={styles.count}>{COPY.ITEM_COUNT(page.cart.count)}</p>
				<ul className={styles.lineList}>
					{A.mapWithIndex(
						page.cart.items,
						(index: number, item: TMarketplaceCartItem): ReactElement => (
							<CartLine
								key={`${item.slug}-${item.option}-${item.license}`}
								item={item}
								line={quoteLineFor(page.pricing.quote, item)}
								onQuantity={(quantity: number): void =>
									page.cart.update(index, { quantity })
								}
								onRemove={(): void => page.cart.remove(index)}
							/>
						),
					)}
				</ul>
			</div>
			<CartSummary page={page} titleId={summaryId} />
			<div className={styles.stickyBar}>
				<div className={styles.stickyTotal}>
					<span>{COPY.TOTAL}</span>
					<strong>{formatIdr(page.pricing.quote?.totalIdr ?? 0)}</strong>
				</div>
				{page.canContinue ? (
					<Link href={page.checkoutHref} className="button button-primary">
						{COPY.CONTINUE}
					</Link>
				) : (
					<button type="button" className="button button-primary" disabled>
						{COPY.CONTINUE}
					</button>
				)}
			</div>
		</div>
	);
};
