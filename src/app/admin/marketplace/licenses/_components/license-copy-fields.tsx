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

type TLicenseCopyFieldsProps = {
	form: TLicenseForm;
};

const L = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.LICENSES;
const SUMMARY_ROWS = 3;
const TERMS_ROWS = 14;

export const LicenseCopyFields: FC<TLicenseCopyFieldsProps> = (
	props,
): ReactElement => (
	<div className={styles.fieldset}>
		<FormField
			label={L.FIELD_SUMMARY}
			hint={L.SUMMARY_HINT}
			error={props.form.errors.summary}
		>
			{(field: TFormFieldControl): ReactElement => (
				<textarea
					id={field.id}
					name={LICENSE_FIELD.SUMMARY}
					className={styles.textarea}
					rows={SUMMARY_ROWS}
					value={props.form.draft.summary}
					onChange={props.form.change}
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid}
				/>
			)}
		</FormField>
		<FormField
			label={L.FIELD_TERMS}
			hint={L.TERMS_HINT}
			error={props.form.errors.terms}
		>
			{(field: TFormFieldControl): ReactElement => (
				<textarea
					id={field.id}
					name={LICENSE_FIELD.TERMS}
					className={styles.textarea}
					rows={TERMS_ROWS}
					value={props.form.draft.terms}
					onChange={props.form.change}
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid}
				/>
			)}
		</FormField>
	</div>
);
