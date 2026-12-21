"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import type { TCartPage } from "../_hooks/use-cart-page";
import styles from "../cart.module.css";
import { DiscountField } from "./discount-field";
import { OrderTotals } from "./order-totals";

type TCartSummaryProps = {
	page: TCartPage;
	titleId: string;
};

const COPY = MARKETPLACE_MESSAGE.CART;

export const CartSummary: FC<TCartSummaryProps> = (props): ReactElement => {
	const quote = props.page.pricing.quote;
	return (
		<section className={styles.summary} aria-labelledby={props.titleId}>
			<h2 id={props.titleId} className={styles.summaryTitle}>
				{COPY.SUMMARY_TITLE}
			</h2>
			<DiscountField
				discount={props.page.discount}
				quoteError={quote?.discountError ?? null}
			/>
			<div aria-busy={props.page.pricing.loading} aria-live="polite">
				<OrderTotals
					subtotalIdr={quote?.subtotalIdr ?? 0}
					discountIdr={quote?.discountIdr ?? 0}
					totalIdr={quote?.totalIdr ?? 0}
					discountCode={quote?.discount?.code ?? null}
				/>
			</div>
			{props.page.pricing.error ? (
				<div className={styles.alert} role="alert">
					<p>{props.page.pricing.error}</p>
					<button
						type="button"
						className={styles.textButton}
						onClick={props.page.pricing.retry}
					>
						{COPY.RETRY}
					</button>
				</div>
			) : null}
			{props.page.canContinue ? (
				<Link
					href={props.page.checkoutHref}
					className={`button button-primary ${styles.continue}`}
				>
					{COPY.CONTINUE}
				</Link>
			) : (
				<button
					type="button"
					className={`button button-primary ${styles.continue}`}
					disabled
				>
					{props.page.pricing.loading ? COPY.LOADING : COPY.CONTINUE}
				</button>
			)}
			{quote && !quote.ready ? (
				<p className={styles.hint}>{COPY.CONTINUE_BLOCKED}</p>
			) : null}
			<ul className={styles.trust}>
				<li>{COPY.TRUST_DELIVERY}</li>
				<li>{COPY.TRUST_PAYMENT}</li>
				<li>{COPY.TRUST_CURRENCY}</li>
			</ul>
			<Link href={MARKETPLACE_PATH.CATALOG} className={styles.keepBrowsing}>
				{COPY.KEEP_BROWSING}
			</Link>
		</section>
	);
};
