import { priceOrder } from "../checkout/quote";
import {
	designLine,
	fakeMidtrans,
	seedProduct,
	TEST_SIGNATURE_SECRET,
	type TFakeMidtrans,
} from "../checkout/test-fixtures";
import { DISCOUNT_KIND } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { midtransSignature } from "../midtrans-signature";
import { createDiscount } from "../repository/discounts";
import { createOrder } from "../repository/orders";
import { TEST_NOW } from "../test-database";
import { MIDTRANS_CURRENCY, MIDTRANS_PAYMENT_TYPE } from "./constants";

export const TEST_ORDER_NUMBER = "WW-20260101-TEST01";
export const TEST_DISCOUNT_CODE = "LAUNCH10";

const STATUS_OK = "200";
const TRANSACTION_ID = "trx-1";
const FRAUD_ACCEPT = "accept";

export const seedPendingOrder = async (
	db: TMarketplaceDatabase,
): Promise<number> => {
	await seedProduct(db, "shop", true);
	await createDiscount(
		db,
		{ code: TEST_DISCOUNT_CODE, kind: DISCOUNT_KIND.PERCENT, value: 1000 },
		TEST_NOW,
	);
	const priced = await priceOrder(
		db,
		[designLine("shop", 1)],
		TEST_DISCOUNT_CODE,
		TEST_NOW,
	);
	const order = await createOrder(
		db,
		{
			...priced,
			orderNumber: TEST_ORDER_NUMBER,
			customerId: null,
			email: "buyer@example.com",
		},
		TEST_NOW,
	);
	return order.totalIdr;
};

export const grossOf = (amount: number): string => `${amount}.00`;

export const statusReply = (
	transactionStatus: string,
	gross: string,
): TFakeMidtrans =>
	fakeMidtrans(
		(): Response =>
			Response.json({
				status_code: STATUS_OK,
				order_id: TEST_ORDER_NUMBER,
				transaction_id: TRANSACTION_ID,
				transaction_status: transactionStatus,
				fraud_status: FRAUD_ACCEPT,
				gross_amount: gross,
				currency: MIDTRANS_CURRENCY,
				payment_type: MIDTRANS_PAYMENT_TYPE.QRIS,
			}),
	);

export const signedNotification = async (
	gross: string,
	transactionStatus: string,
	secret: string = TEST_SIGNATURE_SECRET,
): Promise<Record<string, string>> => ({
	order_id: TEST_ORDER_NUMBER,
	status_code: STATUS_OK,
	gross_amount: gross,
	transaction_status: transactionStatus,
	signature_key: await midtransSignature(
		{ orderId: TEST_ORDER_NUMBER, statusCode: STATUS_OK, grossAmount: gross },
		secret,
	),
});
