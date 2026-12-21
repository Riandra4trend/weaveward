"use client";

import type { FC, ReactElement } from "react";
import type { TMarketplaceCategoryCount } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { formatNumber } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import type { TCategoryEditing } from "../_hooks/use-category-editing";
import { CategoryActions } from "./category-actions";
import { CategoryEditForm } from "./category-edit-form";

type TCategoryRowProps = {
	category: TMarketplaceCategoryCount;
	editing: TCategoryEditing;
	columns: number;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const CategoryRow: FC<TCategoryRowProps> = (props): ReactElement =>
	props.editing.editing === props.category.slug ? (
		<tr>
			<td colSpan={props.columns}>
				<CategoryEditForm
					category={props.category}
					onSaved={props.editing.finish}
					onCancel={props.editing.cancel}
				/>
			</td>
		</tr>
	) : (
		<tr>
			<td>
				<strong>{props.category.name}</strong>
			</td>
			<td className={styles.mono}>{props.category.slug}</td>
			<td className={styles.muted}>
				{props.category.description || SHELL.EMPTY_VALUE}
			</td>
			<td className={styles.numeric}>
				{formatNumber(props.category.sortOrder)}
			</td>
			<td className={styles.numeric}>
				{formatNumber(props.category.productCount)}
			</td>
			<td>
				<CategoryActions category={props.category} editing={props.editing} />
			</td>
		</tr>
	);
