"use client";

import { type FC, type ReactElement, useId } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ActionFeedback } from "../../_components/action-feedback";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import styles from "../../marketplace-admin.module.css";
import { useCategoryForm } from "../_hooks/use-category-form";
import { CATEGORY_FIELD } from "../_utils/category-draft";
import { CategoryFields } from "./category-fields";

const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const C = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.CATEGORIES;

export const CategoryCreateForm: FC = (): ReactElement => {
	const titleId = useId();
	const form = useCategoryForm({ category: null });
	return (
		<section className={styles.panel} aria-labelledby={titleId}>
			<h2 id={titleId} className={styles.panelTitle}>
				{C.CREATE_TITLE}
			</h2>
			<p className={styles.panelLead}>{C.CREATE_LEAD}</p>
			<form className={styles.fieldset} onSubmit={form.submit} noValidate>
				<FormField
					label={C.FIELD_SLUG}
					hint={C.SLUG_HINT}
					error={form.errors.slug}
				>
					{(field: TFormFieldControl): ReactElement => (
						<input
							id={field.id}
							name={CATEGORY_FIELD.SLUG}
							className={styles.input}
							value={form.draft.slug}
							onChange={form.change}
							aria-describedby={field.describedBy}
							aria-invalid={field.invalid}
							autoCapitalize="none"
							autoComplete="off"
							spellCheck={false}
							required
						/>
					)}
				</FormField>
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
						{form.action.busy ? SHELL.SAVING : C.CREATE_SUBMIT}
					</button>
				</div>
				<ActionFeedback
					error={form.action.error}
					success={form.action.success}
				/>
			</form>
		</section>
	);
};
