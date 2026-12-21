"use client";

import { A } from "@mobily/ts-belt";
import { type FC, type ReactElement, useId } from "react";
import {
	DISCOUNT_KINDS,
	type TDiscountKind,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import styles from "../../marketplace-admin.module.css";
import type { TDiscountForm } from "../_hooks/use-discount-form";
import { DISCOUNT_FIELD } from "../_utils/discount-draft";
import { discountKindLabel } from "../_utils/discount-view";

type TDiscountIdentityFieldsProps = {
	form: TDiscountForm;
};

const DM = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.DISCOUNTS;

export const DiscountIdentityFields: FC<TDiscountIdentityFieldsProps> = (
	props,
): ReactElement => {
	const kindErrorId = useId();
	const kindGroup = useId();
	return (
		<>
			<FormField
				label={DM.FIELD_CODE}
				hint={DM.CODE_HINT}
				error={props.form.errors.code}
			>
				{(field: TFormFieldControl): ReactElement => (
					<input
						id={field.id}
						name={DISCOUNT_FIELD.CODE}
						className={styles.input}
						value={props.form.draft.code}
						onChange={props.form.change}
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid}
						autoCapitalize="characters"
						autoComplete="off"
						spellCheck={false}
						required
					/>
				)}
			</FormField>
			<FormField
				label={DM.FIELD_DESCRIPTION}
				error={props.form.errors.description}
			>
				{(field: TFormFieldControl): ReactElement => (
					<input
						id={field.id}
						name={DISCOUNT_FIELD.DESCRIPTION}
						className={styles.input}
						value={props.form.draft.description}
						onChange={props.form.change}
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid}
					/>
				)}
			</FormField>
			<fieldset
				className={styles.fieldset}
				aria-describedby={props.form.errors.kind ? kindErrorId : undefined}
			>
				<legend className={styles.label}>{DM.FIELD_KIND}</legend>
				<div className={styles.actions}>
					{A.map(
						DISCOUNT_KINDS,
						(kind: TDiscountKind): ReactElement => (
							<label key={kind} className={styles.check}>
								<input
									type="radio"
									name={kindGroup}
									value={kind}
									checked={props.form.draft.kind === kind}
									onChange={props.form.changeKind}
								/>
								{discountKindLabel(kind)}
							</label>
						),
					)}
				</div>
				{props.form.errors.kind ? (
					<p id={kindErrorId} className={styles.fieldError} role="alert">
						{props.form.errors.kind}
					</p>
				) : null}
			</fieldset>
		</>
	);
};
