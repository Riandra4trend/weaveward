import { SERVICE_SLUG } from "@/content/types";
import { CMS_ARTICLE_STATUS } from "@/lib/cms/constants";
import type { TCmsArticle } from "@/lib/cms/types";

export const ARTICLE_QUERY_KEY = "article";

export const NEW_ARTICLE = "new";

export const DEFAULT_CATEGORY = "Digital Transformation";

export const TAG_SEPARATOR = ",";

export const TAG_JOINER = ", ";

export const MAX_EDITOR_TAGS = 10;

export const MAX_SLUG_LENGTH = 100;

export const WORDS_PER_MINUTE = 220;

export const PREVIEW_DELAY_MS = 250;

export const TITLE_FOCUS_DELAY_MS = 50;

export const EDITABLE_KEYS = [
	"title",
	"slug",
	"bodyMarkdown",
	"excerpt",
	"category",
	"tags",
	"service",
	"thumbnail",
	"thumbnailAlt",
	"metaTitle",
	"metaDescription",
	"status",
] as const satisfies readonly (keyof TCmsArticle)[];

export type TEditableKey = (typeof EDITABLE_KEYS)[number];

export type TEditableArticle = Pick<TCmsArticle, TEditableKey>;

export const EMPTY_EDITABLE: TEditableArticle = {
	title: "",
	slug: "",
	bodyMarkdown: "",
	excerpt: "",
	category: DEFAULT_CATEGORY,
	tags: [],
	service: SERVICE_SLUG.IT_CONSULTING,
	thumbnail: "",
	thumbnailAlt: "",
	metaTitle: "",
	metaDescription: "",
	status: CMS_ARTICLE_STATUS.DRAFT,
};

export const EDITOR_TAB = {
	WRITE: "write",
	PREVIEW: "preview",
} as const;

export type TEditorTab = (typeof EDITOR_TAB)[keyof typeof EDITOR_TAB];

export const CHECK_THRESHOLD = {
	TITLE: 10,
	DESCRIPTION_MIN: 120,
	DESCRIPTION_MAX: 160,
	WORDS: 300,
	ALT: 8,
} as const;
