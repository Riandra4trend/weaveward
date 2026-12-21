"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { FormStatus } from "../../_components/form-status";
import { ACCOUNT_FIELD_ID } from "../../_constants/account-dom";
import { useProductUpdates } from "../../_hooks/use-product-updates";
import { fieldDescription } from "../../_utils/field-description";
import styles from "../sections.module.css";

export type TProductUpdatesToggleProps = {
	enabled: boolean;
};

const SETTINGS = MARKETPLACE_MESSAGE.ACCOUNT_SETTINGS;

export const ProductUpdatesToggle: FC<TProductUpdatesToggleProps> = (
	props,
): ReactElement => {
	const preference = useProductUpdates(props.enabled);
	const description = fieldDescription(
		ACCOUNT_FIELD_ID.PRODUCT_UPDATES,
		true,
		false,
	);
	return (
		<div className={styles.toggleField}>
			<div className={styles.toggleRow}>
				<div className={styles.toggleText}>
					<label
						htmlFor={ACCOUNT_FIELD_ID.PRODUCT_UPDATES}
						className={styles.toggleLabel}
					>
						{SETTINGS.EMAILS_PRODUCT_UPDATES}
					</label>
					<p id={description.hintId} className={styles.orderMeta}>
						{SETTINGS.EMAILS_PRODUCT_UPDATES_HINT}
					</p>
				</div>
				<input
					id={ACCOUNT_FIELD_ID.PRODUCT_UPDATES}
					type="checkbox"
					role="switch"
					className={styles.switch}
					checked={preference.enabled}
					aria-checked={preference.enabled}
					onChange={preference.toggle}
					disabled={preference.pending}
					aria-describedby={description.describedBy}
					aria-busy={preference.pending}
				/>
			</div>
			<FormStatus
				error={preference.error}
				success={
					preference.saved ? MARKETPLACE_MESSAGE.AUTH.PREFERENCES_SAVED : null
				}
			/>
		</div>
	);
};
