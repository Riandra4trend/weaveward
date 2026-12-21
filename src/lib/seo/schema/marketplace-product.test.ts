import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { absoluteUrl } from "@/content/site";
import {
	ASSET_STATUS,
	LICENSE_TIER,
	PRODUCT_SOURCE,
	PURCHASE_OPTION,
} from "@/lib/marketplace/constants/product";
import type {
	TStorefrontLicense,
	TStorefrontOption,
	TStorefrontProduct,
} from "@/lib/marketplace/storefront/types";
import type { TSchemaNode } from "./constants";
import {
	marketplaceProductDescription,
	marketplaceProductJsonLd,
	marketplaceProductOffers,
	marketplaceShareImage,
} from "./marketplace-product";

const PRODUCT_URL = absoluteUrl("/marketplace/products/harbor-shop");
const ORGANIZATION = { "@id": absoluteUrl("/#organization") };

const product: TStorefrontProduct = {
	slug: "harbor-shop",
	name: "Harbor Shop",
	tagline: "A storefront for small retailers",
	categorySlug: "e-commerce",
	categoryName: "E-commerce",
	source: PRODUCT_SOURCE.TEMPLATE,
	thumbnail: "/marketplace/harbor-shop/cover.png",
	fromPriceIdr: 500_000,
	purchasable: [PURCHASE_OPTION.DESIGN, PURCHASE_OPTION.BUNDLE],
	featured: false,
	description: "A complete storefront.",
	studySlug: null,
	preview: [],
	gallery: [],
	liveDemoUrl: null,
	stack: [],
	highlights: [],
	palette: [],
	designFile: { sizeBytes: 1000, ready: true },
	sourceFile: { sizeBytes: null, ready: false },
	options: [
		{
			option: PURCHASE_OPTION.DESIGN,
			purchasable: true,
			basePriceIdr: 500_000,
			assetStatus: ASSET_STATUS.AVAILABLE,
		},
		{
			option: PURCHASE_OPTION.SOURCE,
			purchasable: false,
			basePriceIdr: 900_000,
			assetStatus: ASSET_STATUS.PENDING,
		},
		{
			option: PURCHASE_OPTION.BUNDLE,
			purchasable: true,
			basePriceIdr: 1_200_000,
			assetStatus: ASSET_STATUS.AVAILABLE,
		},
	],
	releases: [],
	updatedAt: 1_766_000_000_000,
	publishedAt: 1_766_000_000_000,
};

const license = (
	tier: TStorefrontLicense["tier"],
	multiplierBp: number,
): TStorefrontLicense => ({
	tier,
	name: tier,
	multiplierBp,
	summary: "",
	terms: "",
});

const LICENSES: readonly TStorefrontLicense[] = [
	license(LICENSE_TIER.COMMERCIAL, 25_000),
	license(LICENSE_TIER.PERSONAL, 12_000),
];

describe("marketplace product offers", (): void => {
	it("maps every purchasable option to an IDR offer at the personal tier price", (): void => {
		expect(marketplaceProductOffers(product, LICENSES)).toEqual([
			{
				"@type": "Offer",
				name: "Design only",
				price: 600_000,
				priceCurrency: "IDR",
				availability: "https://schema.org/InStock",
				url: PRODUCT_URL,
				seller: ORGANIZATION,
			},
			{
				"@type": "Offer",
				name: "Complete bundle",
				price: 1_440_000,
				priceCurrency: "IDR",
				availability: "https://schema.org/InStock",
				url: PRODUCT_URL,
				seller: ORGANIZATION,
			},
		]);
	});

	it("falls back to the base price without a personal license", (): void => {
		const offers = marketplaceProductOffers(product, [
			license(LICENSE_TIER.AGENCY, 50_000),
		]);
		expect(A.map(offers, (offer: TSchemaNode): unknown => offer.price)).toEqual(
			[500_000, 1_200_000],
		);
	});

	it("omits offers when nothing is purchasable", (): void => {
		const unsold: TStorefrontProduct = {
			...product,
			options: A.map(
				product.options,
				(option: TStorefrontOption): TStorefrontOption => ({
					...option,
					purchasable: false,
				}),
			),
		};
		const graph = marketplaceProductJsonLd(unsold, LICENSES)[
			"@graph"
		] as readonly TSchemaNode[];
		expect(graph[1]).not.toHaveProperty("offers");
	});
});

describe("marketplace product node", (): void => {
	it("describes the product with brand, category, image and page link", (): void => {
		const graph = marketplaceProductJsonLd(product, LICENSES)[
			"@graph"
		] as readonly TSchemaNode[];
		expect(graph[0]).toMatchObject({
			"@type": "WebPage",
			mainEntity: { "@id": `${PRODUCT_URL}#product` },
			breadcrumb: { "@id": `${PRODUCT_URL}#breadcrumb` },
		});
		expect(graph[1]).toMatchObject({
			"@type": "Product",
			"@id": `${PRODUCT_URL}#product`,
			name: "Harbor Shop",
			description: "A storefront for small retailers",
			url: PRODUCT_URL,
			brand: ORGANIZATION,
			category: "E-commerce",
			image: absoluteUrl("/marketplace/harbor-shop/cover.png"),
		});
	});

	it("keeps https images and drops vector thumbnails", (): void => {
		expect(
			marketplaceShareImage({ thumbnail: "https://cdn.example.com/a.png" }),
		).toBe("https://cdn.example.com/a.png");
		expect(marketplaceShareImage({ thumbnail: "/cover.SVG" })).toBeNull();
		expect(marketplaceShareImage({ thumbnail: null })).toBeNull();
	});

	it("uses the tagline, or a truncated description without one", (): void => {
		const description = "word ".repeat(80);
		const summary = marketplaceProductDescription({
			tagline: " ",
			description,
		});
		expect(summary.length).toBeLessThanOrEqual(160);
		expect(summary.endsWith("…")).toBe(true);
	});
});
