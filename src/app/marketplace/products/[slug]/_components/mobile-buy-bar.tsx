"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import type { TPurchaseState } from "../_hooks/use-purchase";
import styles from "./purchase.module.css";

export type TMobileBuyBarProps = {
	purchase: TPurchaseState;
	visible: boolean;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const MobileBuyBar: FC<TMobileBuyBarProps> = (props): ReactElement => {
	const purchase = props.purchase;
	const ready = purchase.totalIdr !== null;
	return (
		<aside
			className={styles.buyBar}
			data-visible={props.visible}
			aria-label={PRODUCT.BUY_BAR_LABEL}
		>
			<p className={styles.barSelection}>
				<span className={styles.barOption}>
					{purchase.option === null
						? null
						: PRODUCT.OPTION_NAME[purchase.option]}
				</span>
				<span className={styles.barPrice}>
					{purchase.totalIdr === null ? null : formatIdr(purchase.totalIdr)}
				</span>
			</p>
			<div className={styles.barActions}>
				{purchase.added ? (
					<Link
						href={MARKETPLACE_PATH.CART}
						className="button button-secondary"
					>
						{PRODUCT.VIEW_CART}
					</Link>
				) : (
					<button
						type="button"
						className="button button-secondary"
						disabled={!ready}
						onClick={purchase.addToCart}
					>
						{PRODUCT.ADD_TO_CART}
					</button>
				)}
				<button
					type="button"
					className="button button-primary"
					disabled={!ready}
					onClick={purchase.buyNow}
				>
					{PRODUCT.BUY_NOW}
				</button>
			</div>
		</aside>
	);
};
