"use client";

import Link from "next/link";
import type { FC, FormEvent, ReactElement } from "react";
import { useId } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import type { TSnapClientConfig } from "@/lib/marketplace/payments/config";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { CartEmpty } from "../../cart/_components/cart-empty";
import { paymentOptions } from "../_constants/payment-options";
import { useCheckout } from "../_hooks/use-checkout";
import type { TCheckoutCustomer } from "../_hooks/use-checkout-form";
import styles from "../checkout.module.css";
import { CheckoutSummary } from "./checkout-summary";
import { ContactSection } from "./contact-section";
import { PayButton } from "./pay-button";
import { PaymentMethods } from "./payment-methods";
import { ReviewSection } from "./review-section";

type TCheckoutViewProps = {
	customer: TCheckoutCustomer | null;
	snap: TSnapClientConfig;
	initialDiscount: string;
};

const COPY = MARKETPLACE_MESSAGE.CHECKOUT;

export const CheckoutView: FC<TCheckoutViewProps> = (props): ReactElement => {
	const checkout = useCheckout(
		props.customer,
		props.snap,
		props.initialDiscount,
	);
	const formId = useId();
	const summaryId = useId();
	const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
		event.preventDefault();
		checkout.submit();
	};
	if (!checkout.hydrated) {
		return <div className={styles.skeleton} aria-busy="true" />;
	}
	if (checkout.empty && !checkout.submitting) {
		return (
			<CartEmpty
				title={COPY.EMPTY_TITLE}
				body={COPY.EMPTY_BODY}
				action={MARKETPLACE_MESSAGE.CART.EMPTY_CTA}
			/>
		);
	}
	return (
		<div className={styles.layout}>
			<form id={formId} className={styles.form} onSubmit={onSubmit} noValidate>
				<Link href={MARKETPLACE_PATH.CART} className={styles.backLink}>
					{COPY.BACK_TO_CART}
				</Link>
				<ContactSection
					form={checkout.form}
					signedIn={props.customer !== null}
				/>
				<PaymentMethods
					options={paymentOptions(props.snap.danaEnabled)}
					selected={checkout.form.method}
					onSelect={checkout.form.setMethod}
				/>
				<ReviewSection form={checkout.form} />
				<p className={styles.formError} role="alert">
					{checkout.error ?? ""}
				</p>
			</form>
			<CheckoutSummary
				checkout={checkout}
				formId={formId}
				titleId={summaryId}
			/>
			<div className={styles.payBar}>
				<div className={styles.payBarTotal}>
					<span>{MARKETPLACE_MESSAGE.CART.TOTAL}</span>
					<strong>{formatIdr(checkout.pricing.quote?.totalIdr ?? 0)}</strong>
				</div>
				<PayButton checkout={checkout} formId={formId} />
			</div>
		</div>
	);
};
