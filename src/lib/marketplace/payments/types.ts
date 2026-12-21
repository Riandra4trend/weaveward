import type { TOrderStatus } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import type { TMarketplaceOrder } from "../schema/order";
import type { TMidtransConfig } from "./config";
import type { TPaymentOutcome } from "./constants";
import type { TMidtransFetch } from "./midtrans-api";

export type TOrderStatusChangeHandler = (
	db: TMarketplaceDatabase,
	orderId: string,
	previous: TOrderStatus,
	now: number,
) => Promise<void>;

export type TPaymentContext = {
	db: TMarketplaceDatabase;
	config: TMidtransConfig;
	fetcher: TMidtransFetch;
	onStatusChange: TOrderStatusChangeHandler;
	now: number;
};

export type TPaymentResult = {
	outcome: TPaymentOutcome;
	order: TMarketplaceOrder | null;
};

export type TPaymentDetails = {
	paymentType: string | null;
	transactionId: string | null;
	transactionStatus: string | null;
	fraudStatus: string | null;
};
