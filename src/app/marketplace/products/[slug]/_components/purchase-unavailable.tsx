import Link from "next/link";
import type { FC, ReactElement } from "react";
import { PURCHASE_ANCHOR } from "@/components/marketplace/dom-anchor";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { PRODUCT_DOM_ID } from "../_constants/product";
import styles from "./purchase.module.css";

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const PurchaseUnavailable: FC = (): ReactElement => (
	<section
		id={PURCHASE_ANCHOR}
		className={styles.panel}
		aria-labelledby={PRODUCT_DOM_ID.PURCHASE_TITLE}
	>
		<h2 id={PRODUCT_DOM_ID.PURCHASE_TITLE} className={styles.panelTitle}>
			{PRODUCT.NOT_ON_SALE_TITLE}
		</h2>
		<p className={styles.notice}>{PRODUCT.NOT_ON_SALE_BODY}</p>
		<Link href={MARKETPLACE_PATH.CATALOG} className="button button-secondary">
			{PRODUCT.NOT_ON_SALE_LINK}
		</Link>
	</section>
);
