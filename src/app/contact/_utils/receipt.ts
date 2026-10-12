import { O, type Option, pipe } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import {
	RECEIPT_STORAGE_KEY,
	RECEIPT_TTL_MS,
	type TEnquiryReceipt,
} from "../_constants/receipt";

const storedReceipt = (): Option<string> =>
	O.fromExecution((): string | null =>
		sessionStorage.getItem(RECEIPT_STORAGE_KEY),
	);

const parseReceipt = (value: string): Option<unknown> =>
	O.fromExecution((): unknown => JSON.parse(value));

const isExpired = (savedAt: number): boolean =>
	Date.now() - savedAt > RECEIPT_TTL_MS;

const freshReference = (receipt: unknown): Option<string> =>
	match(receipt)
		.with(
			{ reference: P.string, savedAt: P.number },
			(saved): Option<string> =>
				isExpired(saved.savedAt) ? O.None : O.Some(saved.reference),
		)
		.otherwise((): Option<string> => O.None);

export const readReceiptReference = (): string | null =>
	pipe(
		storedReceipt(),
		O.flatMap(parseReceipt),
		O.flatMap(freshReference),
		O.toNullable,
	);

export const storeReceipt = (reference: string): void => {
	const receipt: TEnquiryReceipt = { reference, savedAt: Date.now() };
	try {
		sessionStorage.setItem(RECEIPT_STORAGE_KEY, JSON.stringify(receipt));
	} catch {
		return;
	}
};
