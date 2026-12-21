"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import styles from "../../marketplace-admin.module.css";
import type { TLicenseForm } from "../_hooks/use-license-form";
import { LICENSE_FIELD } from "../_utils/license-draft";

type TLicensePricingFieldsProps = {
	form: TLicenseForm;
};

const L = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.LICENSES;

export const LicensePricingFields: FC<TLicensePricingFieldsProps> = (
	props,
): ReactElement => (
	<div className={styles.fieldset}>
		<FormField label={L.FIELD_NAME} error={props.form.errors.name}>
			{(field: TFormFieldControl): ReactElement => (
				<input
					id={field.id}
					name={LICENSE_FIELD.NAME}
					className={styles.input}
					value={props.form.draft.name}
					onChange={props.form.change}
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid}
					required
				/>
			)}
		</FormField>
		<FormField
			label={L.FIELD_MULTIPLIER}
			hint={L.MULTIPLIER_HINT}
			error={props.form.errors.multiplier}
			prefix={L.MULTIPLIER_PREFIX}
		>
			{(field: TFormFieldControl): ReactElement => (
				<input
					id={field.id}
					name={LICENSE_FIELD.MULTIPLIER}
					className={styles.input}
					inputMode="decimal"
					autoComplete="off"
					value={props.form.draft.multiplier}
					onChange={props.form.change}
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid}
					required
				/>
			)}
		</FormField>
		<p className={styles.notice} aria-live="polite">
			{props.form.example}
		</p>
		<FormField
			label={L.FIELD_SORT}
			hint={L.SORT_HINT}
			error={props.form.errors.sortOrder}
		>
			{(field: TFormFieldControl): ReactElement => (
				<input
					id={field.id}
					name={LICENSE_FIELD.SORT_ORDER}
					type="number"
					step={1}
					inputMode="numeric"
					className={styles.input}
					value={props.form.draft.sortOrder}
					onChange={props.form.change}
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid}
				/>
			)}
		</FormField>
		<label className={styles.check}>
			<input
				type="checkbox"
				checked={props.form.draft.active}
				onChange={props.form.toggleActive}
			/>
			{L.FIELD_ACTIVE}
		</label>
	</div>
);
