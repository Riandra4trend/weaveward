import type { FC, ReactElement } from "react";
import { CONTACT_MESSAGE } from "@/messages";

export const EmptyReceipt: FC = (): ReactElement => (
	<>
		<p className="eyebrow">{CONTACT_MESSAGE.RECEIPT_EMPTY_EYEBROW}</p>
		<h1>{CONTACT_MESSAGE.RECEIPT_EMPTY_TITLE}</h1>
		<p>{CONTACT_MESSAGE.RECEIPT_EMPTY_DESCRIPTION}</p>
	</>
);
