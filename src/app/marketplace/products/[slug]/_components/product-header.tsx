import Link from "next/link";
import type { FC, ReactElement } from "react";
import { SOURCE_LABEL } from "@/components/marketplace/option-labels";
import type { TStorefrontProduct } from "@/lib/marketplace/storefront/types";
import { formatDate, isoDate } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { workPath } from "@/shared/routes";
import { LINK_TARGET } from "../_constants/product";
import styles from "./product.module.css";

export type TProductHeaderProps = {
	product: TStorefrontProduct;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const ProductHeader: FC<TProductHeaderProps> = (props): ReactElement => {
	const product = props.product;
	return (
		<header className={styles.header}>
			<div className={styles.titleBlock}>
				<p className="eyebrow">
					{product.categoryName ?? SOURCE_LABEL[product.source]}
				</p>
				<h1 className={styles.title}>{product.name}</h1>
				{product.tagline && <p className={styles.tagline}>{product.tagline}</p>}
				<p className={styles.meta}>
					<span>{SOURCE_LABEL[product.source]}</span>
					<time dateTime={isoDate(product.updatedAt)}>
						{PRODUCT.UPDATED(formatDate(product.updatedAt))}
					</time>
				</p>
			</div>
			{(product.liveDemoUrl !== null || product.studySlug !== null) && (
				<div className={styles.headerLinks}>
					{product.liveDemoUrl !== null && (
						<a
							href={product.liveDemoUrl}
							target={LINK_TARGET.BLANK}
							rel={LINK_TARGET.REL}
							className="button button-secondary"
						>
							{PRODUCT.LIVE_DEMO}
							<span className={styles.newTab}>{PRODUCT.NEW_TAB}</span>
							<span className={styles.externalIcon} aria-hidden="true" />
						</a>
					)}
					{product.studySlug !== null && (
						<Link
							href={workPath(product.studySlug)}
							className={styles.textLink}
						>
							{PRODUCT.CASE_STUDY}
						</Link>
					)}
				</div>
			)}
		</header>
	);
};
