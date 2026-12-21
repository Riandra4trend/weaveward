"use client";

import type { FC, ReactElement } from "react";
import type { TMarketplaceCategoryCount } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import type { TCategoryEditing } from "../_hooks/use-category-editing";
import { CategoryDelete } from "./category-delete";

type TCategoryActionsProps = {
	category: TMarketplaceCategoryCount;
	editing: TCategoryEditing;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const C = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.CATEGORIES;

export const CategoryActions: FC<TCategoryActionsProps> = (
	props,
): ReactElement => (
	<div className={styles.actions}>
		<button
			type="button"
			className={styles.buttonSecondary}
			onClick={(): void => props.editing.start(props.category.slug)}
			aria-label={fillTemplate(C.EDIT_LABEL, { name: props.category.name })}
		>
			{SHELL.EDIT}
		</button>
		<CategoryDelete category={props.category} />
	</div>
);
