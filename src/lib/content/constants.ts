import { ROUTE } from "@/shared/routes";

export const CONTENT_FOLDER = {
	WORK: "work",
	ARTICLES: "articles",
} as const;

export type TContentFolder =
	(typeof CONTENT_FOLDER)[keyof typeof CONTENT_FOLDER];

export const MARKDOWN_FILE_EXTENSION = /\.md$/;

export const DEFAULT_CASE_STUDY_YEAR = 2026;

export const DEFAULT_CASE_STUDY_ORDER = 100;

export const RELATED_CASE_STUDY_LIMIT = 2;

export const DEFAULT_ARTICLE_CATEGORY = "Insights";

export const EDITORIAL_COVER = {
	FOLDER: "/editorial/",
	EXTENSION: ".png",
} as const;

export const ASSET_PATH = {
	ROOT: "/",
	PROTOCOL_RELATIVE: "//",
	PARENT_SEGMENT: "..",
} as const;

export const SYNTHETIC_ASSET_MARKER = "synthetic";

export const ARTICLE_LINK = new RegExp(
	String.raw`\[([^\]]+)\]\(${ROUTE.ARTICLES}/([a-z0-9-]+)(#[^\s)]+)?\)`,
	"g",
);

export const ARTICLE_SEARCH_PARAM = "search";

export const SEARCH_STOPWORDS =
	/\b(what|is|a|an|the|to|for|and|guide|explained)\b/g;

export const SLUG_PART = {
	AMPERSAND: /&/g,
	AND: "and",
	NON_ALPHANUMERIC: /[^a-z0-9]+/g,
	HYPHEN: "-",
	HYPHENS: /-/g,
	EDGE_HYPHENS: /^-|-$/g,
	WHITESPACE_RUN: /\s+/g,
	SPACE: " ",
} as const;

export const ISO_DAY_LENGTH = 10;
