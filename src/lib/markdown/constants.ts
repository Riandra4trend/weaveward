export const WORDS_PER_MINUTE = 220;

export const MIN_READING_MINUTES = 1;

export const FAQ_HEADINGS: readonly string[] = [
	"faq",
	"faqs",
	"frequently asked questions",
];

export const DEFAULT_FAQ_ID = "faq";

export const SIZE_IN_NAME =
	/-(\d{2,5})x(\d{2,5})\.(?:webp|avif|png|jpe?g|gif)$/i;

export const THUMBNAIL_SOURCE = /^\/uploads\/[^/]+\.webp$/i;

export const THUMBNAIL_SIZE = { WIDTH: 1200, HEIGHT: 630 } as const;

export const HTTP_URL = /^https?:\/\//i;

export const WORD_CHARACTER = /[\p{L}\p{N}]/u;

export const WHITESPACE = /\s+/;

export const WHITESPACE_RUN = /\s+/g;

export const SINGLE_SPACE = " ";

export const CODE_LANGUAGE_CLASS = /^language-[\w+-]+$/;

export const CLASS_NAME_PROPERTY = "className";

export const PLAIN_TEXT_LANGUAGES: string[] = ["txt", "text", "plain"];

export const HTML_TAG = {
	A: "a",
	BLOCKQUOTE: "blockquote",
	CODE: "code",
	DIV: "div",
	DETAILS: "details",
	FIGCAPTION: "figcaption",
	FIGURE: "figure",
	H2: "h2",
	H3: "h3",
	H4: "h4",
	H5: "h5",
	H6: "h6",
	HR: "hr",
	IMG: "img",
	LI: "li",
	OL: "ol",
	P: "p",
	PRE: "pre",
	SECTION: "section",
	STRONG: "strong",
	SUMMARY: "summary",
	TABLE: "table",
	UL: "ul",
} as const;

export const BLOCK_TAGS: readonly string[] = [
	HTML_TAG.BLOCKQUOTE,
	HTML_TAG.DETAILS,
	HTML_TAG.DIV,
	HTML_TAG.FIGURE,
	HTML_TAG.H3,
	HTML_TAG.H4,
	HTML_TAG.H5,
	HTML_TAG.H6,
	HTML_TAG.HR,
	HTML_TAG.OL,
	HTML_TAG.P,
	HTML_TAG.PRE,
	HTML_TAG.SECTION,
	HTML_TAG.TABLE,
	HTML_TAG.UL,
];

export const MARKDOWN_CLASS = {
	FAQ: "faq",
	FAQ_ANSWER: "faq-answer",
	FAQ_ITEM: "faq-item",
	FAQ_LIST: "faq-list",
	TABLE_WRAP: "table-wrap",
} as const;

export const IMAGE_ATTRIBUTE = { LOADING: "lazy", DECODING: "async" } as const;

export const EXTERNAL_LINK = {
	TARGET: "_blank",
	REL: ["noopener", "noreferrer"],
} as const;

export const TABLE_REGION = { TAB_INDEX: 0, ROLE: "region" } as const;
