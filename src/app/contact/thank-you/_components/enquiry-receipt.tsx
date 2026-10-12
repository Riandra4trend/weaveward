"use client";

import type { FC, ReactElement } from "react";
import { useEnquiryReceipt } from "../_hooks/use-enquiry-receipt";
import { EmptyReceipt } from "./empty-receipt";
import { SavedReceipt } from "./saved-receipt";

export const EnquiryReceipt: FC = (): ReactElement => {
	const reference = useEnquiryReceipt();
	return reference === null ? (
		<EmptyReceipt />
	) : (
		<SavedReceipt reference={reference} />
	);
};
