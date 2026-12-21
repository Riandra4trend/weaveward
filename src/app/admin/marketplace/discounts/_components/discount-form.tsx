"use client";

import Link from "next/link";
import { type FC, type ReactElement, useId } from "react";
import type { TMarketplaceDiscount } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ActionFeedback } from "../../_components/action-feedback";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import { DISCOUNT_FORM_ID } from "../_constants/discount";
import { useDiscountForm } from "../_hooks/use-discount-form";
import { discountsPath } from "../_utils/discount-view";
import { DiscountAmountFields } from "./discount-amount-fields";
import { DiscountIdentityFields } from "./discount-identity-fields";
import { DiscountWindowFields } from "./discount-window-fields";

type TDiscountFormProps = {
	discount: TMarketplaceDiscount | null;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const DM = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.DISCOUNTS;

export const DiscountForm: FC<TDiscountFormProps> = (props): ReactElement => {
	const titleId = useId();
	const form = useDiscountForm(props.discount);
	const submitLabel = props.discount ? DM.UPDATE_SUBMIT : DM.CREATE_SUBMIT;
	return (
		<section
			id={DISCOUNT_FORM_ID}
			className={styles.panel}
			aria-labelledby={titleId}
		>
			<h2 id={titleId} className={styles.panelTitle}>
				{props.discount
					? fillTemplate(DM.EDIT_TITLE, { code: props.discount.code })
					: DM.CREATE_TITLE}
			</h2>
			<p className={styles.panelLead}>
				{props.discount ? DM.EDIT_LEAD : DM.CREATE_LEAD}
			</p>
			<form className={styles.fieldset} onSubmit={form.submit} noValidate>
				<DiscountIdentityFields form={form} />
				<DiscountAmountFields form={form} />
				<DiscountWindowFields form={form} />
				<label className={styles.check}>
					<input
						type="checkbox"
						checked={form.draft.active}
						onChange={form.toggleActive}
					/>
					{DM.FIELD_ACTIVE}
				</label>
				<div className={styles.actions}>
					<button
						type="submit"
						className={styles.button}
						disabled={form.busy}
						aria-busy={form.busy}
					>
						{form.busy ? SHELL.SAVING : submitLabel}
					</button>
					{props.discount ? (
						<Link className={styles.buttonSecondary} href={discountsPath()}>
							{SHELL.CANCEL}
						</Link>
					) : null}
				</div>
				<ActionFeedback error={form.alert} success={form.success} />
			</form>
		</section>
	);
};
