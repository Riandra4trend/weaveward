import { describe, expect, it } from "vitest";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplaceCustomerPath,
	adminMarketplaceNewProductPath,
	adminMarketplaceOrderPath,
	adminMarketplacePath,
	adminMarketplaceProductPath,
	MARKETPLACE_ACCOUNT_SECTION,
	MARKETPLACE_API_ROUTE,
	MARKETPLACE_CATALOG_PARAM,
	marketplaceAccountPath,
	marketplaceAdminApiPath,
	marketplaceCatalogPath,
	marketplaceDownloadApiPath,
	marketplaceOrderPath,
	marketplaceOrderSyncApiPath,
	marketplaceProductPath,
	ROUTE,
} from "./routes";

describe("marketplace routes", (): void => {
	it("exposes the marketplace entries on ROUTE", (): void => {
		expect(ROUTE.MARKETPLACE).toBe("/marketplace");
		expect(ROUTE.MARKETPLACE_ACCOUNT_RESET).toBe("/marketplace/account/reset");
		expect(ROUTE.ADMIN_MARKETPLACE).toBe("/admin/marketplace");
		expect(ROUTE.API_MARKETPLACE).toBe("/api/marketplace");
		expect(ROUTE.HOME).toBe("/");
	});

	it("builds product and order paths", (): void => {
		expect(marketplaceProductPath("starter-kit")).toBe(
			"/marketplace/products/starter-kit",
		);
		expect(marketplaceOrderPath("WW 1/2")).toBe(
			"/marketplace/orders/WW%201%2F2",
		);
	});

	it("builds account section paths", (): void => {
		expect(marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.OVERVIEW)).toBe(
			ROUTE.MARKETPLACE_ACCOUNT,
		);
		expect(marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.DOWNLOADS)).toBe(
			"/marketplace/account/downloads",
		);
	});

	it("builds catalog paths with and without a query", (): void => {
		expect(marketplaceCatalogPath({})).toBe("/marketplace/catalog");
		expect(
			marketplaceCatalogPath({
				[MARKETPLACE_CATALOG_PARAM.QUERY]: "ui kit",
				[MARKETPLACE_CATALOG_PARAM.PAGE]: "2",
			}),
		).toBe("/marketplace/catalog?q=ui+kit&page=2");
	});

	it("builds admin paths", (): void => {
		expect(adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.OVERVIEW)).toBe(
			"/admin/marketplace",
		);
		expect(adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.DISCOUNTS)).toBe(
			"/admin/marketplace/discounts",
		);
		expect(adminMarketplaceNewProductPath()).toBe(
			"/admin/marketplace/products/new",
		);
		expect(adminMarketplaceProductPath("p1")).toBe(
			"/admin/marketplace/products/p1",
		);
		expect(adminMarketplaceOrderPath("WW-1")).toBe(
			"/admin/marketplace/orders/WW-1",
		);
		expect(adminMarketplaceCustomerPath("c1")).toBe(
			"/admin/marketplace/customers/c1",
		);
	});

	it("builds API paths", (): void => {
		expect(MARKETPLACE_API_ROUTE.PAYMENT_NOTIFICATION).toBe(
			"/api/marketplace/payments/midtrans/notification",
		);
		expect(marketplaceOrderSyncApiPath("WW-1")).toBe(
			"/api/marketplace/orders/WW-1/sync",
		);
		expect(marketplaceDownloadApiPath("a/b")).toBe(
			"/api/marketplace/downloads/a%2Fb",
		);
		expect(marketplaceAdminApiPath("products", "p1")).toBe(
			"/api/marketplace/admin/products/p1",
		);
		expect(marketplaceAdminApiPath()).toBe(MARKETPLACE_API_ROUTE.ADMIN);
	});
});
