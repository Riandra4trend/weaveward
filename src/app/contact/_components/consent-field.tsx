import Link from "next/link";
import type { FC, ReactElement } from "react";
import { LEAD_FIELD } from "@/lib/leads/contract";
import { CONTACT_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { INPUT_TYPE } from "../_constants/form-fields";
import { invalidProps } from "../_utils/field-a11y";
import styles from "../contact.module.css";
import { FieldError } from "./field-error";

export type TConsentFieldProps = {
	error?: string;
};

export const ConsentField: FC<TConsentFieldProps> = (props): ReactElement => (
	<>
		<div className={styles.consent}>
			<input
				id={LEAD_FIELD.CONSENT}
				name={LEAD_FIELD.CONSENT}
				type={INPUT_TYPE.CHECKBOX}
				required
				{...invalidProps(LEAD_FIELD.CONSENT, props.error)}
			/>
			<label htmlFor={LEAD_FIELD.CONSENT}>
				{CONTACT_MESSAGE.CONSENT_BEFORE_LINK}{" "}
				<Link href={ROUTE.PRIVACY}>{CONTACT_MESSAGE.PRIVACY_LINK}</Link>
				{CONTACT_MESSAGE.FULL_STOP} <span>{CONTACT_MESSAGE.REQUIRED_MARK}</span>
			</label>
		</div>
		{props.error && (
			<FieldError name={LEAD_FIELD.CONSENT} error={props.error} />
		)}
	</>
);
