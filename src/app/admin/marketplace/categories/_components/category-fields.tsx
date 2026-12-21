"use client";

import type { ChangeEvent, FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import styles from "../../marketplace-admin.module.css";
import {
	CATEGORY_FIELD,
	type TCategoryDraft,
	type TCategoryErrors,
} from "../_utils/category-draft";

type TCategoryFieldsProps = {
	draft: TCategoryDraft;
	errors: TCategoryErrors;
	onChange: (
		event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => void;
};

const C = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.CATEGORIES;
const DESCRIPTION_ROWS = 3;

export const CategoryFields: FC<TCategoryFieldsProps> = (
	props,
): ReactElement => (
	<>
		<FormField label={C.FIELD_NAME} error={props.errors.name}>
			{(field: TFormFieldControl): ReactElement => (
				<input
					id={field.id}
					name={CATEGORY_FIELD.NAME}
					className={styles.input}
					value={props.draft.name}
					onChange={props.onChange}
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid}
					required
				/>
			)}
		</FormField>
		<FormField label={C.FIELD_DESCRIPTION} error={props.errors.description}>
			{(field: TFormFieldControl): ReactElement => (
				<textarea
					id={field.id}
					name={CATEGORY_FIELD.DESCRIPTION}
					className={styles.textarea}
					rows={DESCRIPTION_ROWS}
					value={props.draft.description}
					onChange={props.onChange}
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid}
				/>
			)}
		</FormField>
		<FormField
			label={C.FIELD_SORT}
			hint={C.SORT_HINT}
			error={props.errors.sortOrder}
		>
			{(field: TFormFieldControl): ReactElement => (
				<input
					id={field.id}
					name={CATEGORY_FIELD.SORT_ORDER}
					type="number"
					step={1}
					inputMode="numeric"
					className={styles.input}
					value={props.draft.sortOrder}
					onChange={props.onChange}
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid}
				/>
			)}
		</FormField>
	</>
);
