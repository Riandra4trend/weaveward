import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import {
	ASSET_STATUS,
	CATEGORY_SLUG,
	EMAIL_STATUS,
	LICENSE_TIER,
	ORDER_STATUS,
	PRODUCT_SOURCE,
	type TEmailStatus,
	type TPurchaseOption,
} from "../constants";
import type {
	TEmailOutcome,
	TMarketplaceEmail,
	TMarketplaceMailer,
} from "../email/types";
import type { TMarketplaceDatabase } from "../database/types";
import { generateOrderNumber } from "../repository/order-number";
import {
	createOrder,
	getOrderByNumber,
	updateOrderPayment,
} from "../repository/orders";
import { createProduct } from "../repository/products";
import type { TMarketplaceOrder } from "../schema/order";
import type { TMarketplaceProduct } from "../schema/product";
import { createLocalFileStorage } from "../storage/local";
import type { TMarketplaceFileStorage } from "../storage/types";
import { TEST_NOW } from "../test-database";
import type { TFulfilmentDeps, TFulfilmentSettings } from "./deps";

export type TRecordingMailer = TMarketplaceMailer & {
	sent: TMarketplaceEmail[];
};

export type TTestProductFiles = {
	designBytes: number | null;
	sourceBytes: number | null;
	uploadDesign: boolean;
	uploadSource: boolean;
};

export const TEST_SETTINGS: TFulfilmentSettings = {
	downloadSecret: "test-download-secret",
	orderSecret: "",
	siteOrigin: "https://weaveward.test",
	notificationEmail: "owner@weaveward.test",
};

const CONTENT_TYPE = "application/octet-stream";
const TEMP_PREFIX = "weaveward-mp-files-";
const TEST_TOTAL = 449_000;

export const recordingMailer = (
	status: TEmailStatus = EMAIL_STATUS.SENT,
): TRecordingMailer => {
	const sent: TMarketplaceEmail[] = [];
	return {
		sent,
		send: async (email: TMarketplaceEmail): Promise<TEmailOutcome> => {
			sent.push(email);
			return {
				status,
				providerId: status === EMAIL_STATUS.SENT ? "re_test" : null,
				error: null,
			};
		},
	};
};

export const testStorage = async (): Promise<TMarketplaceFileStorage> =>
	createLocalFileStorage(await mkdtemp(path.join(tmpdir(), TEMP_PREFIX)));

export const testDeps = (
	db: TMarketplaceDatabase,
	storage: TMarketplaceFileStorage | null,
	mailer: TMarketplaceMailer,
): TFulfilmentDeps => ({ db, storage, mailer, settings: TEST_SETTINGS });

export const seedFileProduct = async (
	db: TMarketplaceDatabase,
	storage: TMarketplaceFileStorage,
	slug: string,
	files: TTestProductFiles,
): Promise<TMarketplaceProduct> => {
	const designKey = `designs/${slug}.fig`;
	const sourceKey = `sources/${slug}.zip`;
	if (files.uploadDesign && files.designBytes !== null) {
		await storage.put({
			key: designKey,
			contentType: CONTENT_TYPE,
			bytes: new Uint8Array(files.designBytes).fill(7),
		});
	}
	if (files.uploadSource && files.sourceBytes !== null) {
		await storage.put({
			key: sourceKey,
			contentType: CONTENT_TYPE,
			bytes: new Uint8Array(files.sourceBytes).fill(9),
		});
	}
	return createProduct(
		db,
		{
			slug,
			name: `Product ${slug}`,
			categorySlug: CATEGORY_SLUG.ECOMMERCE,
			source: PRODUCT_SOURCE.TEMPLATE,
			figmaStatus:
				files.designBytes === null
					? ASSET_STATUS.PENDING
					: ASSET_STATUS.AVAILABLE,
			designObjectKey: files.designBytes === null ? null : designKey,
			designFileSize: files.designBytes,
			sourceStatus:
				files.sourceBytes === null
					? ASSET_STATUS.PENDING
					: ASSET_STATUS.AVAILABLE,
			sourceObjectKey: files.sourceBytes === null ? null : sourceKey,
			sourceFileSize: files.sourceBytes,
		},
		TEST_NOW,
	);
};

export const createTestOrder = async (
	db: TMarketplaceDatabase,
	product: TMarketplaceProduct,
	option: TPurchaseOption,
	email: string,
	customerId: string | null,
	paid: boolean,
): Promise<TMarketplaceOrder> => {
	const orderNumber = generateOrderNumber(TEST_NOW);
	await createOrder(
		db,
		{
			orderNumber,
			customerId,
			email,
			subtotalIdr: TEST_TOTAL,
			discountIdr: 0,
			totalIdr: TEST_TOTAL,
			discountCode: null,
			items: [
				{
					productId: product.id,
					productSlug: product.slug,
					productName: product.name,
					option,
					licenseTier: LICENSE_TIER.PERSONAL,
					licenseName: "Personal",
					multiplierBp: 10_000,
					basePriceIdr: TEST_TOTAL,
					unitPriceIdr: TEST_TOTAL,
					quantity: 1,
					lineTotalIdr: TEST_TOTAL,
				},
			],
		},
		TEST_NOW,
	);
	if (paid) {
		await updateOrderPayment(
			db,
			orderNumber,
			ORDER_STATUS.PENDING,
			{
				status: ORDER_STATUS.PAID,
				paymentType: "bank_transfer",
				transactionId: `tx-${orderNumber}`,
				transactionStatus: "settlement",
				fraudStatus: null,
				paidAt: TEST_NOW,
			},
			TEST_NOW,
		);
	}
	return (await getOrderByNumber(db, orderNumber)) as TMarketplaceOrder;
};
