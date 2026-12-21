import { G } from "@mobily/ts-belt";
import type { Metadata } from "next";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { getCurrentCustomer } from "@/lib/marketplace/auth/current-customer";
import { marketplaceEnvironment } from "@/lib/marketplace/environment";
import {
	midtransConfigFrom,
	snapClientConfig,
} from "@/lib/marketplace/payments/config";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_CHECKOUT_PARAM } from "@/shared/marketplace-routes";
import { CheckoutView } from "./_components/checkout-view";
import styles from "./checkout.module.css";

type TCheckoutPageProps = {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const COPY = MARKETPLACE_MESSAGE.CHECKOUT;

export const metadata: Metadata = {
	title: COPY.META_TITLE,
	description: COPY.META_DESCRIPTION,
	robots: { index: false, follow: false },
};

const CheckoutPage: FC<TCheckoutPageProps> = async (
	props,
): Promise<ReactElement> => {
	await connection();
	const searchParams = await props.searchParams;
	const discount = searchParams[MARKETPLACE_CHECKOUT_PARAM.DISCOUNT];
	const session = await getCurrentCustomer();
	const snap = snapClientConfig(
		midtransConfigFrom(marketplaceEnvironment().env),
	);
	return (
		<section className={styles.page}>
			<div className="container">
				<header className={styles.header}>
					<p className="eyebrow">{COPY.EYEBROW}</p>
					<h1 className={styles.title}>{COPY.TITLE}</h1>
					<p className={styles.subtitle}>{COPY.SUBTITLE}</p>
				</header>
				<CheckoutView
					customer={
						session
							? { email: session.customer.email, name: session.customer.name }
							: null
					}
					snap={snap}
					initialDiscount={G.isString(discount) ? discount : ""}
				/>
			</div>
		</section>
	);
};

export default CheckoutPage;
