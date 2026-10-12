export const ARTICLE_QUERY = {
	SEARCH: "search",
	CATEGORY: "category",
	TAG: "tag",
	SERVICE: "service",
} as const;

export type TArticleQueryKey =
	(typeof ARTICLE_QUERY)[keyof typeof ARTICLE_QUERY];
