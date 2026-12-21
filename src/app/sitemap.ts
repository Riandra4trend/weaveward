import { getArticleSummaries, getCaseStudies } from "@/lib/content";
import { storefrontSitemapProducts } from "@/lib/marketplace/storefront/tracking";
import { marketplaceSitemapEntries } from "@/lib/seo/marketplace-sitemap";
import { sitemapEntries } from "@/lib/seo/sitemap";
import type { MetadataRoute } from "next";
import { connection } from "next/server";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
	await connection();
	const [articles, studies, products] = await Promise.all([
		getArticleSummaries(),
		getCaseStudies(),
		storefrontSitemapProducts(),
	]);
	return [
		...sitemapEntries(articles, studies),
		...marketplaceSitemapEntries(products),
	];
};

export default sitemap;
