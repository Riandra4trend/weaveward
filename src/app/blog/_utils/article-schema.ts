import { absoluteUrl, site } from "@/content/site";
import type { TArticle } from "@/content/types";
import { siteDateTime } from "@/lib/seo/date";
import {
	KEYWORD_SEPARATOR,
	SCHEMA_FRAGMENT,
	SCHEMA_TYPE,
	type TSchemaNode,
} from "@/lib/seo/schema/constants";
import { faqPageNodes } from "@/lib/seo/schema/faq";
import {
	organizationId,
	reference,
	schemaId,
	webPageId,
} from "@/lib/seo/schema/ids";
import { pageJsonLd } from "@/lib/seo/schema/web-page";
import { articlePath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";

const authorNode = (): TSchemaNode => ({
	"@type": SCHEMA_TYPE.ORGANIZATION,
	"@id": organizationId(),
	name: site.name,
	url: site.url,
});

export const blogPostingNode = (
	article: TArticle,
	path: string,
): TSchemaNode => {
	const published = siteDateTime(article.date);
	const modified = siteDateTime(article.updated || article.date);
	return {
		"@type": SCHEMA_TYPE.BLOG_POSTING,
		"@id": schemaId(path, SCHEMA_FRAGMENT.ARTICLE),
		headline: article.title,
		description: article.excerpt,
		url: absoluteUrl(path),
		mainEntityOfPage: reference(webPageId(path)),
		inLanguage: site.locale,
		author: authorNode(),
		publisher: reference(organizationId()),
		articleSection: article.category,
		...(published ? { datePublished: published } : {}),
		...(modified ? { dateModified: modified } : {}),
		...(article.thumbnail ? { image: absoluteUrl(article.thumbnail) } : {}),
		...(A.isNotEmpty(article.tags)
			? { keywords: A.join(article.tags, KEYWORD_SEPARATOR) }
			: {}),
		...(article.wordCount ? { wordCount: article.wordCount } : {}),
	};
};

export const articleJsonLd = (article: TArticle): TSchemaNode => {
	const path = articlePath(article.slug);
	return pageJsonLd(
		{
			type: SCHEMA_TYPE.WEB_PAGE,
			path,
			name: article.title,
			description: article.excerpt,
			breadcrumb: true,
			image: article.thumbnail,
			mainEntity: reference(schemaId(path, SCHEMA_FRAGMENT.ARTICLE)),
		},
		[blogPostingNode(article, path), ...faqPageNodes(path, article.faq ?? [])],
	);
};
