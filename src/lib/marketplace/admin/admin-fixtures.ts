import { A } from "@mobily/ts-belt";
import {
	CATEGORY_SLUG,
	LICENSE_TIER,
	ORDER_STATUS,
	PRODUCT_SOURCE,
	PURCHASE_OPTION,
	type TEntitlementKind,
	type TLicenseTier,
	type TPurchaseOption,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { entitlementKindsFor } from "../delivery-files";
import {
	createEntitlements,
	grantEntitlement,
} from "../repository/entitlements";
import { createOrder, updateOrderPayment } from "../repository/orders";
import { createProduct } from "../repository/products";
import type {
	TEntitlementInput,
	TMarketplaceEntitlement,
} from "../schema/fulfilment";
import type {
	TMarketplaceOrderItem,
	TMarketplaceOrderWithItems,
	TOrderItemInput,
} from "../schema/order";
import type { TMarketplaceProduct } from "../schema/product";

export type TFixtureLine = {
	option: TPurchaseOption;
	license: TLicenseTier;
	unitPriceIdr: number;
};

export const fixtureProduct = (
	db: TMarketplaceDatabase,
	slug: string,
	now: number,
): Promise<TMarketplaceProduct> =>
	createProduct(
		db,
		{
			slug,
			name: slug,
			categorySlug: CATEGORY_SLUG.ECOMMERCE,
			source: PRODUCT_SOURCE.TEMPLATE,
		},
		now,
	);

export const DESIGN_LINE: TFixtureLine = {
	option: PURCHASE_OPTION.DESIGN,
	license: LICENSE_TIER.PERSONAL,
	unitPriceIdr: 100_000,
};

export const fixtureOrder = (
	db: TMarketplaceDatabase,
	product: TMarketplaceProduct,
	orderNumber: string,
	email: string,
	customerId: string | null,
	lines: readonly TFixtureLine[],
	now: number,
): Promise<TMarketplaceOrderWithItems> => {
	const items = [
		...A.map(
			lines,
			(line: TFixtureLine): TOrderItemInput => ({
				productId: product.id,
				productSlug: product.slug,
				productName: product.name,
				option: line.option,
				licenseTier: line.license,
				licenseName: line.license,
				multiplierBp: 10_000,
				basePriceIdr: line.unitPriceIdr,
				unitPriceIdr: line.unitPriceIdr,
				quantity: 1,
				lineTotalIdr: line.unitPriceIdr,
			}),
		),
	];
	const total = A.reduce(
		lines,
		0,
		(sum: number, line: TFixtureLine): number => sum + line.unitPriceIdr,
	);
	return createOrder(
		db,
		{
			orderNumber,
			customerId,
			email,
			subtotalIdr: total,
			discountIdr: 0,
			totalIdr: total,
			discountCode: null,
			items,
		},
		now,
	);
};

export const markPaid = async (
	db: TMarketplaceDatabase,
	order: TMarketplaceOrderWithItems,
	paidAt: number,
): Promise<TMarketplaceEntitlement[]> => {
	await updateOrderPayment(
		db,
		order.orderNumber,
		ORDER_STATUS.PENDING,
		{
			status: ORDER_STATUS.PAID,
			paymentType: "bank_transfer",
			transactionId: `tx-${order.orderNumber}`,
			transactionStatus: "settlement",
			fraudStatus: null,
			paidAt,
		},
		paidAt,
	);
	const entitlements = await createEntitlements(
		db,
		[
			...A.flat(
				A.map(
					order.items,
					(item: TMarketplaceOrderItem): TEntitlementInput[] => [
						...A.map(
							entitlementKindsFor(item.option),
							(kind: TEntitlementKind): TEntitlementInput => ({
								customerId: order.customerId,
								email: order.email,
								orderItemId: item.id,
								productId: item.productId,
								kind,
							}),
						),
					],
				),
			),
		],
		paidAt,
	);
	return Promise.all(
		A.map(
			entitlements,
			(
				entitlement: TMarketplaceEntitlement,
			): Promise<TMarketplaceEntitlement> =>
				grantEntitlement(db, entitlement.id, paidAt),
		),
	);
};
