import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ASSET_STATUS,
	CATEGORY_SLUG,
	DEFAULT_PRICES_IDR,
	PRICE_PROFILE,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	PURCHASE_OPTION,
} from "../constants";
import { openMemorySqlite } from "../database/local";
import { sqliteMarketplaceDatabase } from "../database/sqlite";
import { getProductListing } from "../repository/catalog";
import type { TTemplateEntry } from "../schema/templates";
import { TEST_NOW } from "../test-database";
import type { TSeedProduct } from "./plan";
import { seedSql } from "./sql";
import type { TGeneratedContent } from "./study-source";
import { seedPlan } from "./template-plan";

const SHOWCASE =
	"https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/";
const COVER = "/work/shop/interface-preview.png";

const study = (
	slug: string,
	extra: Record<string, unknown>,
): { data: unknown } => ({
	data: {
		slug,
		project: slug,
		title: slug,
		summary: slug,
		services: ["web-apps"],
		...extra,
	},
});

const CONTENT: TGeneratedContent = {
	assets: [COVER],
	work: [
		study("shop", {
			portfolioGroup: "e-commerce",
			sourceUrl: `${SHOWCASE}shop`,
			cover: COVER,
			gallery: [{ src: "/missing.png", alt: "x" }],
		}),
		study("fusera-copier-parts-app", {
			portfolioGroup: "e-commerce",
			sourceUrl: `${SHOWCASE}fusera`,
		}),
		study("etalasa-pos-erp", {
			portfolioGroup: "business-systems",
			sourceUrl: `${SHOWCASE}etalasa`,
		}),
		study("rukisa-wedding-photo-sharing", {}),
		study("competition-management-system", {}),
		study("mobile-only", { services: ["mobile-apps"] }),
	],
};

const CAPTURE = "/marketplace/tpl-clinic/home-";

const TEMPLATE: TTemplateEntry = {
	slug: "tpl-clinic",
	name: "Clinic",
	category: CATEGORY_SLUG.BUSINESS_WEBSITE,
	tagline: "Clinic template",
	summary: "A clinic website template.",
	highlights: ["Booking"],
	palette: [],
	typography: { heading: "Inter", body: "Inter" },
	stack: ["Astro"],
	pages: [
		{
			key: "home",
			name: "Home",
			path: "/",
			laptop: { src: `${CAPTURE}laptop.webp`, width: 1200, height: 750 },
			tablet: { src: `${CAPTURE}tablet.webp`, width: 820, height: 1180 },
			mobile: { src: `${CAPTURE}mobile.webp`, width: 480, height: 1040 },
		},
	],
	liveUrl: "https://templates.weaveward.com/tpl-clinic/",
	figmaUrl: "https://www.figma.com/design/example",
	designObjectKey: "templates/tpl-clinic/design.fig",
};

const bySlug = (
	plan: readonly TSeedProduct[],
	slug: string,
): TSeedProduct | undefined =>
	A.find(plan, (seed: TSeedProduct): boolean => seed.input.slug === slug) ??
	undefined;

describe("seedPlan", (): void => {
	const plan = seedPlan(CONTENT, { templates: [TEMPLATE] });

	it("excludes studies that must not be sold and studies outside web work", (): void => {
		expect(
			A.map(plan, (seed: TSeedProduct): string => seed.input.slug),
		).toEqual([
			"shop",
			"fusera-copier-parts-app",
			"etalasa-pos-erp",
			"rukisa-wedding-photo-sharing",
			"tpl-clinic",
		]);
	});

	it("keeps products in draft until a file is uploaded and names the missing file", (): void => {
		const shop = bySlug(plan, "shop");
		expect(shop?.input.status).toBe(PRODUCT_STATUS.DRAFT);
		expect(shop?.input.sourceStatus).toBe(ASSET_STATUS.AVAILABLE);
		expect(shop?.input.sourceObjectKey).toBeNull();
		expect(shop?.input.reviewNotes).toContain(
			MARKETPLACE_MESSAGE.SEED.SOURCE_FILE_MISSING,
		);
		expect(shop?.input.repoUrl).toBe(`${SHOWCASE}shop`);
		expect(shop?.input.thumbnail).toBe(COVER);
		expect(shop?.input.gallery).toEqual([]);
		expect(bySlug(plan, "fusera-copier-parts-app")?.input.figmaStatus).toBe(
			ASSET_STATUS.REVIEW,
		);
		const rukisa = bySlug(plan, "rukisa-wedding-photo-sharing");
		expect(rukisa?.input.status).toBe(PRODUCT_STATUS.DRAFT);
		expect(rukisa?.input.reviewNotes).toContain("co-founder approval");
	});

	it("prices business apps and websites from the defaults", (): void => {
		expect(bySlug(plan, "shop")?.prices).toEqual(
			DEFAULT_PRICES_IDR[PRICE_PROFILE.WEBSITE],
		);
		expect(bySlug(plan, "fusera-copier-parts-app")?.prices).toEqual(
			DEFAULT_PRICES_IDR[PRICE_PROFILE.BUSINESS_APP],
		);
		expect(bySlug(plan, "etalasa-pos-erp")?.input.categorySlug).toBe(
			CATEGORY_SLUG.BUSINESS_APP,
		);
	});

	it("seeds manifest templates with their own source and uploaded files", (): void => {
		const template = bySlug(plan, "tpl-clinic");
		expect(template?.input.source).toBe(PRODUCT_SOURCE.TEMPLATE);
		expect(template?.input.figmaStatus).toBe(ASSET_STATUS.AVAILABLE);
		expect(template?.input.designObjectKey).toBe(TEMPLATE.designObjectKey);
		expect(template?.input.sourceStatus).toBe(ASSET_STATUS.PENDING);
		expect(template?.input.status).toBe(PRODUCT_STATUS.PUBLISHED);
		expect(template?.input.reviewNotes).toBe(
			MARKETPLACE_MESSAGE.SEED.TEMPLATE_SOURCE_PENDING,
		);
		expect(template?.input.thumbnail).toBe(TEMPLATE.pages[0]?.laptop.src);
	});
});

describe("seedSql", (): void => {
	it("is idempotent and keeps edited prices and statuses unless reset", async (): Promise<void> => {
		const sqlite = await openMemorySqlite(process.cwd(), TEST_NOW);
		const db = sqliteMarketplaceDatabase(sqlite);
		const plan = seedPlan(CONTENT, null);
		let id = 0;
		const options = {
			now: TEST_NOW,
			reset: false,
			newId: (): string => `id-${++id}`,
		};
		sqlite.exec(seedSql(plan, options));
		sqlite.exec("UPDATE mp_prices SET amount_idr = 1 WHERE option = 'source'");
		sqlite.exec(
			"UPDATE mp_products SET status = 'archived', source_object_key = 'products/shop/source.zip', source_file_size = 2048 WHERE slug = 'shop'",
		);
		sqlite.exec(seedSql(plan, options));
		const kept = await getProductListing(db, "shop");
		expect(kept?.status).toBe(PRODUCT_STATUS.ARCHIVED);
		expect(kept?.prices).toHaveLength(3);
		expect(
			A.find(
				kept?.prices ?? [],
				(price) => price.option === PURCHASE_OPTION.SOURCE,
			)?.amountIdr,
		).toBe(1);
		sqlite.exec(seedSql(plan, { ...options, reset: true }));
		const reset = await getProductListing(db, "shop");
		expect(reset?.status).toBe(PRODUCT_STATUS.DRAFT);
		expect(reset?.sourceObjectKey).toBe("products/shop/source.zip");
		expect(reset?.sourceFileSize).toBe(2048);
		expect(reset?.fromPriceIdr).toBe(
			DEFAULT_PRICES_IDR[PRICE_PROFILE.WEBSITE][PURCHASE_OPTION.SOURCE],
		);
	});
});
