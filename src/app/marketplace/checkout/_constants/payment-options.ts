import {
	PAYMENT_METHOD,
	type TPaymentMethod,
} from "@/lib/marketplace/payments/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";

export type TPaymentOption = {
	method: TPaymentMethod;
	label: string;
	detail: string;
};

const COPY = MARKETPLACE_MESSAGE.PAYMENT;

export const paymentOptions = (danaEnabled: boolean): TPaymentOption[] => [
	{
		method: PAYMENT_METHOD.QRIS,
		label: COPY.METHOD_QRIS,
		detail: COPY.METHOD_QRIS_DETAIL,
	},
	{
		method: PAYMENT_METHOD.VIRTUAL_ACCOUNT,
		label: COPY.METHOD_VIRTUAL_ACCOUNT,
		detail: COPY.METHOD_VIRTUAL_ACCOUNT_DETAIL,
	},
	{
		method: PAYMENT_METHOD.EWALLET,
		label: COPY.METHOD_EWALLET,
		detail: danaEnabled
			? COPY.METHOD_EWALLET_DETAIL_DANA
			: COPY.METHOD_EWALLET_DETAIL,
	},
	{
		method: PAYMENT_METHOD.CARD,
		label: COPY.METHOD_CARD,
		detail: COPY.METHOD_CARD_DETAIL,
	},
];
