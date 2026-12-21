import { absoluteUrl } from "@/content/site";
import { marketplaceProductPath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import type { MetadataRoute } from "next";
import type { TSitemapEntry } from "./sitemap";

export type TMarketplaceSitemapProduct = {
	slug: string;
	updatedAt: number;
	thumbnail: string | null;
};

const productEntry = (product: TMarketplaceSitemapProduct): TSitemapEntry => ({
	url: absoluteUrl(marketplaceProductPath(product.slug)),
	lastModified: new Date(product.updatedAt).toISOString(),
	...(product.thumbnail ? { images: [absoluteUrl(product.thumbnail)] } : {}),
});

export const marketplaceSitemapEntries = (
	products: readonly TMarketplaceSitemapProduct[],
): MetadataRoute.Sitemap => [...A.map(products, productEntry)];
