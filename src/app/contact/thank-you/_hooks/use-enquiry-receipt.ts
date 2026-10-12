import { useSyncExternalStore } from "react";
import { readReceiptReference } from "../../_utils/receipt";

const unsubscribe = (): void => undefined;

const subscribe = (): (() => void) => unsubscribe;

const serverReference = (): string | null => null;

export const useEnquiryReceipt = (): string | null =>
	useSyncExternalStore(subscribe, readReceiptReference, serverReference);
