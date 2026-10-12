import type { FC, ReactElement } from "react";
import { LEAD_FIELD } from "@/lib/leads/contract";
import { CONTACT_MESSAGE } from "@/messages";
import { AUTOCOMPLETE } from "../_constants/form-fields";
import styles from "../contact.module.css";

export const HoneypotField: FC = (): ReactElement => (
	<div className={styles.honeypot} aria-hidden="true">
		<label htmlFor={LEAD_FIELD.WEBSITE}>{CONTACT_MESSAGE.HONEYPOT_LABEL}</label>
		<input
			id={LEAD_FIELD.WEBSITE}
			name={LEAD_FIELD.WEBSITE}
			tabIndex={-1}
			autoComplete={AUTOCOMPLETE.OFF}
		/>
	</div>
);
