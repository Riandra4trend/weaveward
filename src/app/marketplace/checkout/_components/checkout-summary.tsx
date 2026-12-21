import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import { OPTION_LABEL } from "@/components/marketplace/option-labels";
import type { TQuoteLine } from "@/lib/marketplace/checkout/price-cart";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { DiscountField } from "../../cart/_components/discount-field";
import { OrderTotals } from "../../cart/_components/order-totals";
import type { TCheckout } from "../_hooks/use-checkout";
import styles from "../checkout.module.css";
import { PayButton } from "./pay-button";

type TCheckoutSummaryProps = {
	checkout: TCheckout;
	formId: string;
	titleId: string;
};

const COPY = MARKETPLACE_MESSAGE.CHECKOUT;
const CART = MARKETPLACE_MESSAGE.CART;

export const CheckoutSummary: FC<TCheckoutSummaryProps> = (
	props,
): ReactElement => {
	const quote = props.checkout.pricing.quote;
	return (
		<aside className={styles.summary} aria-labelledby={props.titleId}>
			<h2 id={props.titleId} className={styles.summaryTitle}>
				{CART.SUMMARY_TITLE}
			</h2>
			<ul className={styles.summaryLines}>
				{A.map(
					quote?.lines ?? [],
					(line: TQuoteLine): ReactElement => (
						<li
							key={`${line.slug}-${line.option}-${line.license}`}
							className={styles.summaryLine}
						>
							<span className={styles.summaryName}>
								<strong>{line.productName}</strong>
								<span>
									{COPY.LINE_META(
										OPTION_LABEL[line.option],
										line.licenseName,
										line.quantity,
									)}
								</span>
								{line.issue ? (
									<span className={styles.error}>{line.issue}</span>
								) : null}
							</span>
							<span className={styles.summaryPrice}>
								{formatIdr(line.lineTotalIdr)}
							</span>
						</li>
					),
				)}
			</ul>
			<DiscountField
				discount={props.checkout.discount}
				quoteError={quote?.discountError ?? null}
			/>
			<div aria-busy={props.checkout.pricing.loading} aria-live="polite">
				<OrderTotals
					subtotalIdr={quote?.subtotalIdr ?? 0}
					discountIdr={quote?.discountIdr ?? 0}
					totalIdr={quote?.totalIdr ?? 0}
					discountCode={quote?.discount?.code ?? null}
				/>
			</div>
			<div className={styles.summaryPay}>
				<PayButton checkout={props.checkout} formId={props.formId} />
			</div>
			<p className={styles.secureNote}>{COPY.SECURE_NOTE}</p>
		</aside>
	);
};
