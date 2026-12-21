import { A, D } from "@mobily/ts-belt";
import { ENTITLEMENT_KIND, ENTITLEMENT_STATUS } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { grantedFile } from "../fulfilment/access";
import { listCustomerEntitlements } from "../repository/entitlements";
import { listLicenses } from "../repository/licenses";
import { getProductById } from "../repository/products";
import { listReleasesForProducts } from "../repository/releases";
import type { TMarketplaceLicense } from "../schema/commerce";
import type {
	TMarketplaceEntitlement,
	TMarketplaceRelease,
} from "../schema/fulfilment";
import type { TMarketplaceOrderItem } from "../schema/order";
import type { TMarketplaceProduct } from "../schema/product";
import { formatLicenseKey } from "./license-key";
import { listAccountOrders } from "./orders";
import type {
	TAccountLicense,
	TAccountOrder,
	TAccountPurchase,
	TAccountRelease,
} from "./types";

type TItemContext = { item: TMarketplaceOrderItem; order: TAccountOrder };

const itemIndex = (
	orders: readonly TAccountOrder[],
): Record<string, TItemContext> =>
	D.fromPairs(
		A.flat(
			A.map(orders, (order: TAccountOrder): readonly [string, TItemContext][] =>
				A.map(
					order.items,
					(item: TMarketplaceOrderItem): [string, TItemContext] => [
						item.id,
						{ item, order },
					],
				),
			),
		),
	);

const productIndex = async (
	db: TMarketplaceDatabase,
	ids: readonly string[],
): Promise<Record<string, TMarketplaceProduct>> => {
	const products = await Promise.all(
		A.map(
			A.uniq(ids),
			(id: string): Promise<TMarketplaceProduct | null> =>
				getProductById(db, id),
		),
	);
	return D.fromPairs(
		A.filterMap(
			products,
			(
				product: TMarketplaceProduct | null,
			): [string, TMarketplaceProduct] | undefined =>
				product ? [product.id, product] : undefined,
		),
	);
};

const toPurchase = (
	entitlement: TMarketplaceEntitlement,
	context: TItemContext,
	product: TMarketplaceProduct | null,
): TAccountPurchase => {
	const file = grantedFile(entitlement, product);
	const designGranted =
		entitlement.kind === ENTITLEMENT_KIND.DESIGN &&
		entitlement.status === ENTITLEMENT_STATUS.GRANTED;
	return {
		entitlementId: entitlement.id,
		licenseKey: formatLicenseKey(entitlement.id),
		kind: entitlement.kind,
		status: entitlement.status,
		productId: entitlement.productId,
		productName: product?.name ?? context.item.productName,
		productSlug: product?.slug ?? context.item.productSlug,
		thumbnail: product?.thumbnail ?? null,
		figmaUrl: designGranted ? (product?.figmaUrl ?? null) : null,
		orderNumber: context.order.orderNumber,
		orderedAt: context.order.createdAt,
		option: context.item.option,
		licenseTier: context.item.licenseTier,
		licenseName: context.item.licenseName,
		fileAvailable: file !== null,
		fileSize: file?.size ?? null,
		grantedAt: entitlement.grantedAt,
		revokedAt: entitlement.revokedAt,
	};
};

export const listAccountPurchases = async (
	db: TMarketplaceDatabase,
	customerId: string,
): Promise<TAccountPurchase[]> => {
	const [entitlements, orders] = await Promise.all([
		listCustomerEntitlements(db, customerId),
		listAccountOrders(db, customerId),
	]);
	const items = itemIndex(orders);
	const products = await productIndex(
		db,
		A.map(
			entitlements,
			(value: TMarketplaceEntitlement): string => value.productId,
		),
	);
	return [
		...A.filterMap(
			entitlements,
			(entitlement: TMarketplaceEntitlement): TAccountPurchase | undefined => {
				const context = items[entitlement.orderItemId];
				return context
					? toPurchase(
							entitlement,
							context,
							products[entitlement.productId] ?? null,
						)
					: undefined;
			},
		),
	];
};

export const listAccountLicenses = async (
	db: TMarketplaceDatabase,
	customerId: string,
): Promise<TAccountLicense[]> => {
	const [purchases, licenses] = await Promise.all([
		listAccountPurchases(db, customerId),
		listLicenses(db),
	]);
	return [
		...A.map(purchases, (purchase: TAccountPurchase): TAccountLicense => {
			const license = A.find(
				licenses,
				(value: TMarketplaceLicense): boolean =>
					value.tier === purchase.licenseTier,
			);
			return {
				licenseKey: purchase.licenseKey,
				entitlementId: purchase.entitlementId,
				tier: purchase.licenseTier,
				name: purchase.licenseName,
				summary: license?.summary ?? "",
				terms: license?.terms ?? "",
				productName: purchase.productName,
				productSlug: purchase.productSlug,
				kind: purchase.kind,
				orderNumber: purchase.orderNumber,
				status: purchase.status,
			};
		}),
	];
};

export const listAccountReleases = async (
	db: TMarketplaceDatabase,
	customerId: string,
): Promise<TAccountRelease[]> => {
	const purchases = await listAccountPurchases(db, customerId);
	const owned = A.filter(
		purchases,
		(purchase: TAccountPurchase): boolean =>
			purchase.status === ENTITLEMENT_STATUS.GRANTED,
	);
	const releases = await listReleasesForProducts(
		db,
		A.uniq(
			A.map(owned, (purchase: TAccountPurchase): string => purchase.productId),
		),
		null,
	);
	return [
		...A.map(releases, (release: TMarketplaceRelease): TAccountRelease => {
			const product = A.find(
				owned,
				(purchase: TAccountPurchase): boolean =>
					purchase.productId === release.productId,
			);
			return {
				id: release.id,
				productName: product?.productName ?? release.productId,
				productSlug: product?.productSlug ?? release.productId,
				version: release.version,
				notes: release.notes,
				releasedAt: release.releasedAt,
			};
		}),
	];
};
