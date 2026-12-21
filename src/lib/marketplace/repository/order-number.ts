import { A, S } from "@mobily/ts-belt";
import { ORDER_NUMBER } from "../constants";

const ISO_DATE_LENGTH = 10;
const ISO_DATE_SEPARATOR = "-";
const NO_SEPARATOR = "";

export const generateOrderNumber = (
	now: number,
	randomBytes: Uint8Array = crypto.getRandomValues(
		new Uint8Array(ORDER_NUMBER.RANDOM_LENGTH),
	),
): string => {
	const date = S.removeAll(
		S.slice(new Date(now).toISOString(), 0, ISO_DATE_LENGTH),
		ISO_DATE_SEPARATOR,
	);
	const suffix = A.join(
		A.map(
			A.take([...randomBytes], ORDER_NUMBER.RANDOM_LENGTH),
			(byte: number): string =>
				S.getUnsafe(
					ORDER_NUMBER.ALPHABET,
					byte % S.length(ORDER_NUMBER.ALPHABET),
				),
		),
		NO_SEPARATOR,
	);
	return A.join([ORDER_NUMBER.PREFIX, date, suffix], ORDER_NUMBER.SEPARATOR);
};
