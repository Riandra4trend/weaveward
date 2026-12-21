"use client";

import { type FC, type ReactElement, useId } from "react";
import type { TMarketplaceLicense } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ActionFeedback } from "../../_components/action-feedback";
import { StatusPill } from "../../_components/status-pill";
import { PILL_TONE } from "../../_constants/tone";
import { fillTemplate, formatDateTime } from "../../_utils/format";
import { licenseLabel } from "../../_utils/labels";
import styles from "../../marketplace-admin.module.css";
import { useLicenseForm } from "../_hooks/use-license-form";
import { LicenseCopyFields } from "./license-copy-fields";
import { LicensePricingFields } from "./license-pricing-fields";

type TLicenseCardProps = {
	license: TMarketplaceLicense;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const L = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.LICENSES;

export const LicenseCard: FC<TLicenseCardProps> = (props): ReactElement => {
	const titleId = useId();
	const form = useLicenseForm(props.license);
	return (
		<section className={styles.panel} aria-labelledby={titleId}>
			<div className={styles.panelHead}>
				<div>
					<h2 id={titleId} className={styles.panelTitle}>
						{licenseLabel(props.license.tier)}
					</h2>
					<p className={styles.muted}>
						{fillTemplate(L.UPDATED_AT, {
							date: formatDateTime(props.license.updatedAt),
						})}
					</p>
				</div>
				<StatusPill
					label={props.license.active ? L.ACTIVE : L.INACTIVE}
					tone={props.license.active ? PILL_TONE.SUCCESS : PILL_TONE.NEUTRAL}
				/>
			</div>
			<form className={styles.fieldset} onSubmit={form.submit} noValidate>
				<div className={styles.grid2}>
					<LicensePricingFields form={form} />
					<LicenseCopyFields form={form} />
				</div>
				<div className={styles.actions}>
					<button
						type="submit"
						className={styles.button}
						disabled={form.action.busy}
						aria-busy={form.action.busy}
					>
						{form.action.busy ? SHELL.SAVING : L.SAVE}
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
