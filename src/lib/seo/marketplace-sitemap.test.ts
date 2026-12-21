import { absoluteUrl } from "@/content/site";
import { describe, expect, it } from "vitest";
import { marketplaceSitemapEntries } from "./marketplace-sitemap";

const UPDATED_AT = Date.UTC(2026, 11, 1, 8, 30);

describe("marketplaceSitemapEntries", (): void => {
	it("lists each product with its change date and thumbnail", (): void => {
		expect(
			marketplaceSitemapEntries([
				{ slug: "ui-kit", updatedAt: UPDATED_AT, thumbnail: "/media/ui.png" },
				{ slug: "icons", updatedAt: UPDATED_AT, thumbnail: null },
			]),
		).toEqual([
			{
				url: absoluteUrl("/marketplace/products/ui-kit"),
				lastModified: "2026-12-01T08:30:00.000Z",
				images: [absoluteUrl("/media/ui.png")],
			},
			{
				url: absoluteUrl("/marketplace/products/icons"),
				lastModified: "2026-12-01T08:30:00.000Z",
			},
		]);
	});

	it("returns nothing without products", (): void => {
		expect(marketplaceSitemapEntries([])).toEqual([]);
	});
});
