"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import type { TPurchaseState } from "../_hooks/use-purchase";
import styles from "./purchase.module.css";

export type TPurchaseSummaryProps = {
	purchase: TPurchaseState;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const PurchaseSummary: FC<TPurchaseSummaryProps> = (
	props,
): ReactElement => {
	const purchase = props.purchase;
	const ready = purchase.totalIdr !== null;
	return (
		<div className={styles.summary}>
			<p className={styles.total}>
				<span className={styles.totalLabel}>{PRODUCT.TOTAL}</span>
				<output className={styles.totalValue} aria-live="polite">
					{purchase.totalIdr === null ? null : formatIdr(purchase.totalIdr)}
				</output>
			</p>
			<p className={styles.currencyNote}>
				{MARKETPLACE_MESSAGE.STOREFRONT.PRICE_CURRENCY_NOTE}
			</p>
			<div className={styles.actions}>
				<button
					type="button"
					className="button button-primary"
					disabled={!ready}
					onClick={purchase.buyNow}
				>
					{PRODUCT.BUY_NOW}
				</button>
				<button
					type="button"
					className="button button-secondary"
					disabled={!ready}
					onClick={purchase.addToCart}
				>
					{PRODUCT.ADD_TO_CART}
				</button>
			</div>
			<div className={styles.status} role="status">
				{purchase.added && purchase.option !== null && purchase.license && (
					<p className={styles.added}>
						{PRODUCT.ADDED(
							PRODUCT.OPTION_NAME[purchase.option],
							purchase.license.name,
						)}{" "}
						<Link href={MARKETPLACE_PATH.CART} className={styles.cartLink}>
							{PRODUCT.VIEW_CART}
						</Link>
					</p>
				)}
			</div>
		</div>
	);
};
