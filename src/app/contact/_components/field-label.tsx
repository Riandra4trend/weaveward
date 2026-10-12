import type { FC, ReactElement } from "react";
import { CONTACT_MESSAGE } from "@/messages";
import styles from "../contact.module.css";

export type TFieldLabelProps = {
	htmlFor: string;
	label: string;
	required: boolean;
};

export const FieldLabel: FC<TFieldLabelProps> = (props): ReactElement => (
	<label htmlFor={props.htmlFor}>
		{props.label}{" "}
		{props.required ? (
			<span>{CONTACT_MESSAGE.REQUIRED_MARK}</span>
		) : (
			<span className={styles.optional}>{CONTACT_MESSAGE.OPTIONAL}</span>
		)}
	</label>
);
