"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import styles from "../../marketplace-admin.module.css";
import type { TDiscountForm } from "../_hooks/use-discount-form";
import { DISCOUNT_FIELD } from "../_utils/discount-draft";

type TDiscountWindowFieldsProps = {
	form: TDiscountForm;
};

const DM = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.DISCOUNTS;

export const DiscountWindowFields: FC<TDiscountWindowFieldsProps> = (
	props,
): ReactElement => (
	<div className={styles.grid2}>
		<FormField
			label={DM.FIELD_STARTS}
			hint={DM.STARTS_HINT}
			error={props.form.errors.startsAt}
		>
			{(field: TFormFieldControl): ReactElement => (
				<input
					id={field.id}
					name={DISCOUNT_FIELD.STARTS_AT}
					type="date"
					className={styles.input}
					value={props.form.draft.startsAt}
					onChange={props.form.change}
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid}
				/>
			)}
		</FormField>
		<FormField
			label={DM.FIELD_ENDS}
			hint={DM.ENDS_HINT}
			error={props.form.errors.endsAt}
		>
			{(field: TFormFieldControl): ReactElement => (
				<input
					id={field.id}
					name={DISCOUNT_FIELD.ENDS_AT}
					type="date"
					min={props.form.draft.startsAt || undefined}
					className={styles.input}
					value={props.form.draft.endsAt}
					onChange={props.form.change}
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid}
				/>
			)}
		</FormField>
	</div>
);
