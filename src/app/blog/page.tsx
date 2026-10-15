import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { getArticles } from "@/lib/content";
import { articlesJsonLd } from "@/lib/seo/schema/pages";
import { ARTICLE_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import type { FC, ReactElement } from "react";
import { ArticleBrowser } from "./_components/article-browser";
import { ArticlesHero } from "./_components/articles-hero";
import { LatestArticle } from "./_components/latest-article";
import { ARTICLE_DOM_ID } from "./_constants/article-dom";
import { ARTICLES_PER_PAGE } from "./_constants/article-paging";
import { toArticleListItem } from "./_utils/article-list-item";
import { articleListingMetadata } from "./_utils/article-metadata";
import {
	articleFiltersFrom,
	filtersKey,
	hasActiveFilter,
	type TArticleQuery,
} from "./_utils/article-query";
import { categoryHubPath, latestArticle } from "./_utils/article-selection";

type TBlogPageProps = {
	searchParams: Promise<TArticleQuery>;
};

export const generateMetadata = async (
	props: TBlogPageProps,
): Promise<Metadata> =>
	articleListingMetadata(
		hasActiveFilter(articleFiltersFrom(await props.searchParams)),
	);

const BlogPage: FC<TBlogPageProps> = async (props): Promise<ReactElement> => {
	const [articles, query] = await Promise.all([
		getArticles(),
		props.searchParams,
	]);
	const filters = articleFiltersFrom(query);
	const hub = categoryHubPath(articles, filters);
	if (hub) permanentRedirect(hub);
	const filtered = hasActiveFilter(filters);
	const latest = filtered ? undefined : latestArticle(articles);
	return (
		<>
			<JsonLd
				data={articlesJsonLd(
					filtered ? [] : A.take(articles, ARTICLES_PER_PAGE),
				)}
			/>
			<ArticlesHero />
			{latest ? <LatestArticle article={latest} /> : null}
			<section
				className="section"
				id={ARTICLE_DOM_ID.LIBRARY}
				aria-labelledby={ARTICLE_DOM_ID.LIBRARY_HEADING}
			>
				<div className="container">
					<ArticleBrowser
						key={filtersKey(filters)}
						initialFilters={filters}
						items={A.map(articles, toArticleListItem)}
					/>
				</div>
			</section>
			<CtaBand
				title={ARTICLE_MESSAGE.LISTING_CTA_TITLE}
				description={ARTICLE_MESSAGE.LISTING_CTA_DESCRIPTION}
			/>
		</>
	);
};

export default BlogPage;
