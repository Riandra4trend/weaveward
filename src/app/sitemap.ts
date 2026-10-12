import { getArticleSummaries, getCaseStudies } from "@/lib/content";
import { sitemapEntries } from "@/lib/seo/sitemap";
import type { MetadataRoute } from "next";
import { connection } from "next/server";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
	await connection();
	const [articles, studies] = await Promise.all([
		getArticleSummaries(),
		getCaseStudies(),
	]);
	return sitemapEntries(articles, studies);
};

export default sitemap;
