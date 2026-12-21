import "server-only";
import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { logger } from "@/lib/logger";
import {
	CATALOG_FILTER,
	CATALOG_PAGING,
	CATALOG_SORT,
	MARKETPLACE_LOG_EVENT,
	PRODUCT_SOURCE,
	PRODUCT_STATUSES,
	PURCHASE_OPTIONS,
	type TCatalogFilter,
	type TProductSource,
	type TPurchaseOption,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { listProducts } from "../repository/catalog";
import { deletePrice, listPrices, setPrice } from "../repository/prices";
import {
	createProduct,
	requireProduct,
	updateProduct,
} from "../repository/products";
import { listReleases } from "../repository/releases";
import type { TCatalogPage } from "../schema/product";
import {
	adminProductQuerySchema,
	priceAmountsFrom,
	type TAdminPrices,
	type TAdminProductDetail,
	type TAdminProductInput,
	type TAdminProductQueryInput,
} from "./product-schema";
import {
	assertStatusAllowed,
	isPublishable,
	optionReadiness,
} from "./publish-guard";

const sourceFilter = (source: TProductSource): TCatalogFilter =>
	match(source)
		.with(
			PRODUCT_SOURCE.EXISTING,
			(): TCatalogFilter => CATALOG_FILTER.EXISTING,
		)
		.with(
			PRODUCT_SOURCE.TEMPLATE,
			(): TCatalogFilter => CATALOG_FILTER.TEMPLATE,
		)
		.exhaustive();

export const listAdminProducts = (
	db: TMarketplaceDatabase,
	input: TAdminProductQueryInput,
): Promise<TCatalogPage> => {
	const query = adminProductQuerySchema.parse(input);
	return listProducts(db, {
		query: query.search,
		statuses: query.status ? [query.status] : [...PRODUCT_STATUSES],
		filters: query.source ? [sourceFilter(query.source)] : [],
		categorySlug: query.category,
		sort: CATALOG_SORT.FEATURED,
		page: query.page,
		pageSize: CATALOG_PAGING.MAX_PAGE_SIZE,
	});
};

export const getAdminProduct = async (
	db: TMarketplaceDatabase,
	id: string,
): Promise<TAdminProductDetail> => {
	const product = await requireProduct(db, id);
	const prices = await listPrices(db, id);
	return {
		product,
		prices,
		releases: await listReleases(db, id),
		readiness: optionReadiness(product, prices),
		publishable: isPublishable(product, prices),
	};
};

const syncPrices = async (
	db: TMarketplaceDatabase,
	productId: string,
	prices: TAdminPrices,
	now: number,
): Promise<void> => {
	await Promise.all(
		A.map(PURCHASE_OPTIONS, (option: TPurchaseOption): Promise<unknown> => {
			const amountIdr = prices[option];
			return amountIdr === null
				? deletePrice(db, productId, option)
				: setPrice(db, { productId, option, amountIdr }, now);
		}),
	);
};

export const saveAdminProduct = async (
	db: TMarketplaceDatabase,
	id: string | null,
	input: TAdminProductInput,
	now: number,
): Promise<TAdminProductDetail> => {
	const { prices, ...fields } = input;
	const current = id === null ? null : await requireProduct(db, id);
	assertStatusAllowed(
		fields.status,
		{
			figmaStatus: fields.figmaStatus,
			sourceStatus: fields.sourceStatus,
			designObjectKey: current?.designObjectKey ?? null,
			sourceObjectKey: current?.sourceObjectKey ?? null,
		},
		priceAmountsFrom(prices),
	);
	const product = current
		? await updateProduct(db, current.id, fields, now)
		: await createProduct(db, fields, now);
	await syncPrices(db, product.id, prices, now);
	logger.info(MARKETPLACE_LOG_EVENT.PRODUCT_SAVED, {
		productId: product.id,
		slug: product.slug,
		status: product.status,
		created: current === null,
	});
	return getAdminProduct(db, product.id);
};
