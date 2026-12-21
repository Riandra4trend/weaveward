"use client";

import type { FC, ReactElement } from "react";
import type { TMarketplaceCategoryCount } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillTemplate, formatNumber } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import type { TCategoryEditing } from "../_hooks/use-category-editing";
import { CategoryActions } from "./category-actions";
import { CategoryEditForm } from "./category-edit-form";

type TCategoryCardProps = {
	category: TMarketplaceCategoryCount;
	editing: TCategoryEditing;
};

const C = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.CATEGORIES;

export const CategoryCard: FC<TCategoryCardProps> = (props): ReactElement => (
	<li className={styles.card}>
		{props.editing.editing === props.category.slug ? (
			<CategoryEditForm
				category={props.category}
				onSaved={props.editing.finish}
				onCancel={props.editing.cancel}
			/>
		) : (
			<>
				<div className={styles.cardRow}>
					<strong>{props.category.name}</strong>
					<span className={styles.mono}>{props.category.slug}</span>
				</div>
				{props.category.description ? (
					<p className={styles.muted}>{props.category.description}</p>
				) : null}
				<div className={styles.cardRow}>
					<span className={styles.muted}>
						{fillTemplate(C.SORT_VALUE, {
							order: formatNumber(props.category.sortOrder),
						})}
					</span>
					<span>
						{fillTemplate(C.PRODUCT_COUNT, {
							count: formatNumber(props.category.productCount),
						})}
					</span>
				</div>
				<CategoryActions category={props.category} editing={props.editing} />
			</>
		)}
	</li>
);
