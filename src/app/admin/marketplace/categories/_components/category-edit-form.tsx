"use client";

import type { FC, ReactElement } from "react";
import type { TMarketplaceCategory } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ActionFeedback } from "../../_components/action-feedback";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import { useCategoryForm } from "../_hooks/use-category-form";
import { CategoryFields } from "./category-fields";

type TCategoryEditFormProps = {
	category: TMarketplaceCategory;
	onSaved: () => void;
	onCancel: () => void;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const C = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.CATEGORIES;

export const CategoryEditForm: FC<TCategoryEditFormProps> = (
	props,
): ReactElement => {
	const form = useCategoryForm({
		category: props.category,
		onSaved: props.onSaved,
	});
	const title = fillTemplate(C.EDIT_TITLE, { name: props.category.name });
	return (
		<form
			className={styles.fieldset}
			onSubmit={form.submit}
			aria-label={title}
			noValidate
		>
			<div className={styles.cardRow}>
				<strong>{title}</strong>
				<span className={styles.mono}>{props.category.slug}</span>
			</div>
			<CategoryFields
				draft={form.draft}
				errors={form.errors}
				onChange={form.change}
			/>
			<div className={styles.actions}>
				<button
					type="submit"
					className={styles.button}
					disabled={form.action.busy}
					aria-busy={form.action.busy}
				>
					{form.action.busy ? SHELL.SAVING : SHELL.SAVE}
				</button>
				<button
					type="button"
					className={styles.buttonSecondary}
					onClick={props.onCancel}
					disabled={form.action.busy}
				>
					{SHELL.CANCEL}
				</button>
			</div>
			<ActionFeedback error={form.action.error} success={null} />
		</form>
	);
};
