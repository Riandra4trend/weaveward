import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { CartView } from "./_components/cart-view";
import styles from "./cart.module.css";

const COPY = MARKETPLACE_MESSAGE.CART;

export const metadata: Metadata = {
	title: COPY.META_TITLE,
	description: COPY.META_DESCRIPTION,
	robots: { index: false, follow: false },
};

const CartPage: FC = (): ReactElement => (
	<section className={styles.page}>
		<div className="container">
			<header className={styles.header}>
				<p className="eyebrow">{COPY.EYEBROW}</p>
				<h1 className={styles.title}>{COPY.TITLE}</h1>
			</header>
			<CartView />
		</div>
	</section>
);

export default CartPage;
