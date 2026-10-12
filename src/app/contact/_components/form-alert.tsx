import type { FC, ReactElement, RefObject } from "react";
import { CONTACT_MESSAGE } from "@/messages";
import type { TFormAlert } from "../_hooks/use-contact-form";
import styles from "../contact.module.css";

export type TFormAlertProps = {
	alert: TFormAlert;
	alertRef: RefObject<HTMLDivElement | null>;
};

export const FormAlert: FC<TFormAlertProps> = (props): ReactElement => (
	<div ref={props.alertRef} role="alert" tabIndex={-1} className={styles.error}>
		{props.alert.message}
		{props.alert.reference && (
			<span className={styles.errorReference}>
				{CONTACT_MESSAGE.ERROR_REFERENCE} {props.alert.reference}
			</span>
		)}
	</div>
);
