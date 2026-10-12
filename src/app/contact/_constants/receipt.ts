export const RECEIPT_STORAGE_KEY = "weaveward-enquiry-receipt";

export const RECEIPT_TTL_MS = 3_600_000;

export type TEnquiryReceipt = {
	reference: string;
	savedAt: number;
};
