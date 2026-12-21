import type { FC, ReactElement } from "react";
import { ShotGrid } from "@/components/marketplace/shot-grid";
import type { TStorefrontCard } from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PRODUCT_DOM_ID } from "../_constants/product";
import styles from "./product.module.css";

export type TRelatedProductsProps = {
	cards: readonly TStorefrontCard[];
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const RelatedProducts: FC<TRelatedProductsProps> = (
	props,
): ReactElement => (
	<section
		className={styles.related}
		aria-labelledby={PRODUCT_DOM_ID.RELATED_TITLE}
	>
		<div className="container">
			<h2 id={PRODUCT_DOM_ID.RELATED_TITLE} className={styles.relatedTitle}>
				{PRODUCT.RELATED_TITLE}
			</h2>
			<ShotGrid
				cards={props.cards}
				headingLevel={3}
				label={PRODUCT.RELATED_LABEL}
				wide
			/>
		</div>
	</section>
);
