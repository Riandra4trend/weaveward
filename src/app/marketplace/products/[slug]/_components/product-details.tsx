import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TStorefrontProduct } from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PRODUCT_DOM_ID } from "../_constants/product";
import { descriptionParagraphs } from "../_utils/details";
import styles from "./details.module.css";
import { PaletteSwatches } from "./palette-swatches";
import { ProductSpecs } from "./product-specs";
import { ReleaseNotes } from "./release-notes";

export type TProductDetailsProps = {
	product: TStorefrontProduct;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const ProductDetails: FC<TProductDetailsProps> = (
	props,
): ReactElement => {
	const product = props.product;
	return (
		<section
			className={styles.details}
			aria-labelledby={PRODUCT_DOM_ID.ABOUT_TITLE}
		>
			<h2 id={PRODUCT_DOM_ID.ABOUT_TITLE} className={styles.title}>
				{PRODUCT.ABOUT_TITLE}
			</h2>
			<div className={styles.prose}>
				{A.mapWithIndex(
					descriptionParagraphs(product.description),
					(index: number, paragraph: string): ReactElement => (
						<p key={index}>{paragraph}</p>
					),
				)}
			</div>
			{A.isNotEmpty(product.highlights) && (
				<div className={styles.block}>
					<h3 className={styles.blockTitle}>{PRODUCT.HIGHLIGHTS_TITLE}</h3>
					<ul className={styles.highlights}>
						{A.map(
							product.highlights,
							(highlight: string): ReactElement => (
								<li key={highlight}>{highlight}</li>
							),
						)}
					</ul>
				</div>
			)}
			<ProductSpecs product={product} />
			{A.isNotEmpty(product.palette) && (
				<PaletteSwatches swatches={product.palette} />
			)}
			{A.isNotEmpty(product.releases) && (
				<ReleaseNotes releases={product.releases} />
			)}
		</section>
	);
};
