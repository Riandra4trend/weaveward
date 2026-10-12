import type { FC, ReactElement } from "react";
import { CONTACT_MESSAGE } from "@/messages";
import styles from "../../contact.module.css";

export type TSavedReceiptProps = {
	reference: string;
};

export const SavedReceipt: FC<TSavedReceiptProps> = (props): ReactElement => (
	<>
		<p className="eyebrow">{CONTACT_MESSAGE.RECEIPT_EYEBROW}</p>
		<h1>{CONTACT_MESSAGE.RECEIPT_TITLE}</h1>
		<p>{CONTACT_MESSAGE.RECEIPT_DESCRIPTION}</p>
		<p className={styles.receiptReference}>
			{CONTACT_MESSAGE.RECEIPT_REFERENCE} {props.reference}
		</p>
	</>
);
