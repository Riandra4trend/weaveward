import { hmacMatches, hmacSignature } from "@/lib/cms/auth/crypto";
import { decodeBase64Url } from "@/lib/cms/auth/encoding";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceUnavailable } from "../errors";
import type { TMarketplaceOrder } from "../schema/order";

export type TOrderViewer = {
	customerId: string | null;
	accessToken: string | null;
};

const ORDER_ACCESS_SCOPE = "order-access:";

export const createOrderAccessToken = (
	orderNumber: string,
	secret: string,
): Promise<string> => {
	if (secret === "") {
		throw marketplaceUnavailable(
			MARKETPLACE_MESSAGE.PAYMENT.ORDER_ACCESS_NOT_CONFIGURED,
		);
	}
	return hmacSignature(secret, `${ORDER_ACCESS_SCOPE}${orderNumber}`);
};

export const verifyOrderAccessToken = async (
	orderNumber: string,
	token: string,
	secret: string,
): Promise<boolean> => {
	const signature = decodeBase64Url(token);
	return (
		secret !== "" &&
		signature !== null &&
		(await hmacMatches(
			secret,
			signature,
			`${ORDER_ACCESS_SCOPE}${orderNumber}`,
		))
	);
};

export const canViewOrder = async (
	order: TMarketplaceOrder,
	viewer: TOrderViewer,
	secret: string,
): Promise<boolean> =>
	(viewer.customerId !== null && viewer.customerId === order.customerId) ||
	(viewer.accessToken !== null &&
		(await verifyOrderAccessToken(
			order.orderNumber,
			viewer.accessToken,
			secret,
		)));
