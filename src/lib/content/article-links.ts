import { WORK_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { pipe, S } from "@mobily/ts-belt";
import {
	ARTICLE_LINK,
	ARTICLE_SEARCH_PARAM,
	SEARCH_STOPWORDS,
	SLUG_PART,
} from "./constants";

const searchQuery = (slug: string): string =>
	pipe(
		slug,
		S.replaceByRe(SLUG_PART.HYPHENS, SLUG_PART.SPACE),
		S.replaceByRe(SEARCH_STOPWORDS, ""),
		S.replaceByRe(SLUG_PART.WHITESPACE_RUN, SLUG_PART.SPACE),
		S.trim,
	);

const browseLink = (label: string, slug: string): string =>
	`[${label} ${WORK_MESSAGE.ARTICLE_BROWSE_LINK_SUFFIX}](${ROUTE.ARTICLES}?${ARTICLE_SEARCH_PARAM}=${encodeURIComponent(searchQuery(slug))})`;

export const linkAvailableArticles = (
	content: string,
	knownSlugs: ReadonlySet<string>,
): string =>
	content.replace(
		ARTICLE_LINK,
		(link: string, label: string, slug: string): string =>
			knownSlugs.has(slug) ? link : browseLink(label, slug),
	);
