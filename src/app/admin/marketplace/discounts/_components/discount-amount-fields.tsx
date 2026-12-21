"use client";

import type { FC, ReactElement } from "react";
import { DISCOUNT_KIND } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import styles from "../../marketplace-admin.module.css";
import type { TDiscountForm } from "../_hooks/use-discount-form";
import { DISCOUNT_FIELD } from "../_utils/discount-draft";

type TDiscountAmountFieldsProps = {
	form: TDiscountForm;
};

const DM = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.DISCOUNTS;

export const DiscountAmountFields: FC<TDiscountAmountFieldsProps> = (
	props,
): ReactElement => {
	const percent = props.form.draft.kind === DISCOUNT_KIND.PERCENT;
	return (
		<>
			<FormField
				label={percent ? DM.FIELD_PERCENT : DM.FIELD_AMOUNT}
				hint={percent ? DM.PERCENT_HINT : DM.AMOUNT_HINT}
				error={props.form.errors.value}
				prefix={percent ? undefined : DM.IDR_PREFIX}
				suffix={percent ? DM.PERCENT_SUFFIX : undefined}
			>
				{(field: TFormFieldControl): ReactElement => (
					<input
						id={field.id}
						name={DISCOUNT_FIELD.VALUE}
						className={styles.input}
						inputMode={percent ? "decimal" : "numeric"}
						autoComplete="off"
						value={props.form.draft.value}
						onChange={props.form.change}
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid}
						required
					/>
				)}
			</FormField>
			<div className={styles.grid2}>
				<FormField
					label={DM.FIELD_MIN_SUBTOTAL}
					hint={DM.MIN_SUBTOTAL_HINT}
					error={props.form.errors.minSubtotalIdr}
					prefix={DM.IDR_PREFIX}
				>
					{(field: TFormFieldControl): ReactElement => (
						<input
							id={field.id}
							name={DISCOUNT_FIELD.MIN_SUBTOTAL}
							className={styles.input}
							inputMode="numeric"
							autoComplete="off"
							value={props.form.draft.minSubtotalIdr}
							onChange={props.form.change}
							aria-describedby={field.describedBy}
							aria-invalid={field.invalid}
						/>
					)}
				</FormField>
				<FormField
					label={DM.FIELD_MAX_REDEMPTIONS}
					hint={DM.MAX_REDEMPTIONS_HINT}
					error={props.form.errors.maxRedemptions}
				>
					{(field: TFormFieldControl): ReactElement => (
						<input
							id={field.id}
							name={DISCOUNT_FIELD.MAX_REDEMPTIONS}
							className={styles.input}
							inputMode="numeric"
							autoComplete="off"
							value={props.form.draft.maxRedemptions}
							onChange={props.form.change}
							aria-describedby={field.describedBy}
							aria-invalid={field.invalid}
						/>
					)}
				</FormField>
			</div>
		</>
	);
};
