import { vi } from "vitest";
import type { TMarketplaceCartItem } from "@/components/marketplace/cart/cart-items";
import {
	ASSET_STATUS,
	CATEGORY_SLUG,
	LICENSE_TIER,
	MIDTRANS_ENVIRONMENT,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	PURCHASE_OPTION,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import type { TMidtransConfig } from "../payments/config";
import type { TMidtransFetch } from "../payments/midtrans-api";
import type { TPaymentContext } from "../payments/types";
import { setPrice } from "../repository/prices";
import { createProduct } from "../repository/products";
import type { TMarketplaceProduct } from "../schema/product";
import { TEST_NOW } from "../test-database";

export const TEST_SERVER_KEY = "SB-Mid-server-test";
export const TEST_SIGNATURE_SECRET = "signature-secret-current";
export const TEST_PREVIOUS_SIGNATURE_SECRET = "signature-secret-previous";

export const TEST_PRICES = {
	DESIGN: 449_000,
	SOURCE: 1_490_000,
	BUNDLE: 1_790_000,
} as const;

export const TEST_MIDTRANS_CONFIG: TMidtransConfig = {
	serverKey: TEST_SERVER_KEY,
	signatureSecretKeys: [TEST_SIGNATURE_SECRET, TEST_PREVIOUS_SIGNATURE_SECRET],
	clientKey: "SB-Mid-client-test",
	environment: MIDTRANS_ENVIRONMENT.SANDBOX,
	apiOrigin: "https://api.sandbox.midtrans.com",
	appOrigin: "https://app.sandbox.midtrans.com",
	danaEnabled: false,
};

export const seedProduct = async (
	db: TMarketplaceDatabase,
	slug: string,
	withSource: boolean,
): Promise<TMarketplaceProduct> => {
	const product = await createProduct(
		db,
		{
			slug,
			name: `Product ${slug}`,
			categorySlug: CATEGORY_SLUG.ECOMMERCE,
			source: PRODUCT_SOURCE.TEMPLATE,
			status: PRODUCT_STATUS.PUBLISHED,
			figmaStatus: ASSET_STATUS.AVAILABLE,
			designObjectKey: `designs/${slug}.fig`,
			designFileSize: 1000,
			sourceStatus: withSource ? ASSET_STATUS.AVAILABLE : ASSET_STATUS.PENDING,
			sourceObjectKey: withSource ? `sources/${slug}.zip` : null,
			sourceFileSize: withSource ? 2000 : null,
		},
		TEST_NOW,
	);
	await setPrice(
		db,
		{
			productId: product.id,
			option: PURCHASE_OPTION.DESIGN,
			amountIdr: TEST_PRICES.DESIGN,
		},
		TEST_NOW,
	);
	await setPrice(
		db,
		{
			productId: product.id,
			option: PURCHASE_OPTION.SOURCE,
			amountIdr: TEST_PRICES.SOURCE,
		},
		TEST_NOW,
	);
	await setPrice(
		db,
		{
			productId: product.id,
			option: PURCHASE_OPTION.BUNDLE,
			amountIdr: TEST_PRICES.BUNDLE,
		},
		TEST_NOW,
	);
	return product;
};

export const designLine = (
	slug: string,
	quantity: number,
): TMarketplaceCartItem => ({
	slug,
	option: PURCHASE_OPTION.DESIGN,
	license: LICENSE_TIER.COMMERCIAL,
	quantity,
});

export type TFakeCall = {
	url: string;
	init: RequestInit;
};

export type TFakeMidtrans = {
	fetcher: TMidtransFetch;
	calls: TFakeCall[];
};

export const fakeMidtrans = (
	reply: (url: string) => Response,
): TFakeMidtrans => {
	const calls: TFakeCall[] = [];
	return {
		calls,
		fetcher: (url: string, init: RequestInit): Promise<Response> => {
			calls.push({ url, init });
			return Promise.resolve(reply(url));
		},
	};
};

export const testPaymentContext = (
	db: TMarketplaceDatabase,
	fetcher: TMidtransFetch,
): TPaymentContext => ({
	db,
	config: TEST_MIDTRANS_CONFIG,
	fetcher,
	onStatusChange: vi.fn((): Promise<void> => Promise.resolve()),
	now: TEST_NOW + 60_000,
});
