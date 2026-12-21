import { A } from "@mobily/ts-belt";
import { logger } from "@/lib/logger";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	marketplaceOrderPath,
	withOrderAccess,
} from "@/shared/marketplace-routes";
import { MARKETPLACE_LOG_EVENT, ORDER_LIMIT, ORDER_STATUS } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceInvalid } from "../errors";
import { orderTransition } from "../order-status";
import { applyOrderTransition } from "../payments/apply-transition";
import { requireMidtransServerKey } from "../payments/config";
import { FREE_ORDER_PAYMENT_TYPE } from "../payments/constants";
import { createSnapTransaction } from "../payments/midtrans-api";
import { snapTransactionRequest } from "../payments/snap-payload";
import type { TPaymentContext } from "../payments/types";
import { generateOrderNumber } from "../repository/order-number";
import { createOrder, setOrderSnap } from "../repository/orders";
import type { TMarketplaceOrderWithItems } from "../schema/order";
import { createOrderAccessToken } from "./order-access";
import { priceOrder } from "./quote";
import { CHECKOUT_FIELD, type TCheckoutInput } from "./schema";

export type TSnapReadyHandler = (
	db: TMarketplaceDatabase,
	orderId: string,
	now: number,
) => Promise<void>;

export type TCheckoutContext = TPaymentContext & {
	orderSecret: string;
	siteOrigin: string;
	onSnapReady: TSnapReadyHandler;
};

export type TCheckoutBuyer = {
	customerId: string | null;
	email: string | null;
};

export type TCheckoutResult = {
	orderNumber: string;
	snapToken: string | null;
	redirectUrl: string | null;
	accessToken: string;
	orderUrl: string;
};

type TSnapOpened = Pick<TCheckoutResult, "snapToken" | "redirectUrl">;

const buyerEmail = (input: TCheckoutInput, buyer: TCheckoutBuyer): string => {
	const email = buyer.email ?? input.email ?? null;
	if (email === null) {
		throw marketplaceInvalid(MARKETPLACE_MESSAGE.CHECKOUT.EMAIL_REQUIRED, {
			[CHECKOUT_FIELD.EMAIL]: MARKETPLACE_MESSAGE.CHECKOUT.EMAIL_REQUIRED,
		});
	}
	return email;
};

const completeFreeOrder = async (
	context: TCheckoutContext,
	order: TMarketplaceOrderWithItems,
): Promise<void> => {
	await applyOrderTransition(
		context,
		order,
		orderTransition(order.status, ORDER_STATUS.PAID),
		{
			paymentType: FREE_ORDER_PAYMENT_TYPE,
			transactionId: null,
			transactionStatus: null,
			fraudStatus: null,
		},
	);
};

const openSnap = async (
	context: TCheckoutContext,
	order: TMarketplaceOrderWithItems,
	input: TCheckoutInput,
	finishUrl: string,
): Promise<TSnapOpened> => {
	const snap = await createSnapTransaction(
		context.config,
		snapTransactionRequest(order, {
			customerName: input.name,
			paymentMethod: input.paymentMethod,
			danaEnabled: context.config.danaEnabled,
			finishUrl,
		}),
		context.fetcher,
	).catch((cause: unknown): never => {
		logger.error(MARKETPLACE_LOG_EVENT.SNAP_TRANSACTION_FAILED, {
			orderNumber: order.orderNumber,
			error: cause,
		});
		throw cause;
	});
	await setOrderSnap(
		context.db,
		order.orderNumber,
		snap.token,
		snap.redirect_url,
		context.now,
	);
	logger.info(MARKETPLACE_LOG_EVENT.SNAP_TRANSACTION_CREATED, {
		orderNumber: order.orderNumber,
		paymentMethod: input.paymentMethod,
	});
	await context.onSnapReady(context.db, order.id, context.now);
	return { snapToken: snap.token, redirectUrl: snap.redirect_url };
};

export const startCheckout = async (
	context: TCheckoutContext,
	input: TCheckoutInput,
	buyer: TCheckoutBuyer,
): Promise<TCheckoutResult> => {
	const email = buyerEmail(input, buyer);
	const priced = await priceOrder(
		context.db,
		input.items,
		input.discountCode,
		context.now,
	);
	if (priced.totalIdr > ORDER_LIMIT.MAX_TOTAL_IDR) {
		throw marketplaceInvalid(MARKETPLACE_MESSAGE.ERROR.CART_TOO_LARGE);
	}
	if (priced.totalIdr > 0) {
		requireMidtransServerKey(context.config);
	}
	const orderNumber = generateOrderNumber(context.now);
	const accessToken = await createOrderAccessToken(
		orderNumber,
		context.orderSecret,
	);
	const order = await createOrder(
		context.db,
		{
			orderNumber,
			customerId: buyer.customerId,
			email,
			subtotalIdr: priced.subtotalIdr,
			discountIdr: priced.discountIdr,
			totalIdr: priced.totalIdr,
			discountCode: priced.discountCode,
			items: priced.items,
		},
		context.now,
	);
	logger.info(MARKETPLACE_LOG_EVENT.ORDER_CREATED, {
		orderNumber,
		totalIdr: order.totalIdr,
		itemCount: A.length(order.items),
		guest: buyer.customerId === null,
	});
	const orderUrl = `${context.siteOrigin}${withOrderAccess(marketplaceOrderPath(orderNumber), accessToken)}`;
	if (order.totalIdr === 0) {
		await completeFreeOrder(context, order);
		return {
			orderNumber,
			snapToken: null,
			redirectUrl: null,
			accessToken,
			orderUrl,
		};
	}
	const opened = await openSnap(context, order, input, orderUrl);
	return { orderNumber, accessToken, orderUrl, ...opened };
};
