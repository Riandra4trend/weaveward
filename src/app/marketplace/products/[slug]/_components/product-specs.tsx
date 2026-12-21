import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { SOURCE_LABEL } from "@/components/marketplace/option-labels";
import type { TProductPreview } from "@/lib/marketplace/schema/media";
import type { TStorefrontProduct } from "@/lib/marketplace/storefront/types";
import { formatDate, isoDate } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fileFormats, type TFileFormat } from "../_utils/details";
import styles from "./details.module.css";

export type TProductSpecsProps = {
	product: TStorefrontProduct;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const ProductSpecs: FC<TProductSpecsProps> = (props): ReactElement => {
	const product = props.product;
	const formats = fileFormats(product);
	return (
		<div className={styles.block}>
			<h3 className={styles.blockTitle}>{PRODUCT.SPECS_TITLE}</h3>
			<dl className={styles.specs}>
				{product.categoryName !== null && (
					<div className={styles.spec}>
						<dt>{PRODUCT.SPEC_CATEGORY}</dt>
						<dd>{product.categoryName}</dd>
					</div>
				)}
				<div className={styles.spec}>
					<dt>{PRODUCT.SPEC_ORIGIN}</dt>
					<dd>{SOURCE_LABEL[product.source]}</dd>
				</div>
				{A.isNotEmpty(formats) && (
					<div className={styles.spec}>
						<dt>{PRODUCT.SPEC_FORMATS}</dt>
						{A.map(
							formats,
							(format: TFileFormat): ReactElement => (
								<dd key={format.option}>{format.label}</dd>
							),
						)}
					</div>
				)}
				<div className={styles.spec}>
					<dt>{PRODUCT.SPEC_UPDATED}</dt>
					<dd>
						<time dateTime={isoDate(product.updatedAt)}>
							{formatDate(product.updatedAt)}
						</time>
					</dd>
				</div>
			</dl>
			{A.isNotEmpty(product.stack) && (
				<div className={styles.group}>
					<h3 className={styles.blockTitle}>{PRODUCT.STACK_TITLE}</h3>
					<ul className={styles.chips}>
						{A.map(
							product.stack,
							(item: string): ReactElement => (
								<li key={item} className={styles.chip}>
									{item}
								</li>
							),
						)}
					</ul>
				</div>
			)}
			{A.isNotEmpty(product.preview) && (
				<div className={styles.group}>
					<h3 className={styles.blockTitle}>{PRODUCT.PAGES_TITLE}</h3>
					<ul className={styles.pages}>
						{A.map(
							product.preview,
							(page: TProductPreview): ReactElement => (
								<li key={page.key} className={styles.page}>
									<span className={styles.pageName}>{page.name}</span>
									<code className={styles.pagePath}>{page.path}</code>
								</li>
							),
						)}
					</ul>
				</div>
			)}
		</div>
	);
};
