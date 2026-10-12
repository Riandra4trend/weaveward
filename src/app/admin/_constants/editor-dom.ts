export const EDITOR_FIELD_ID = {
	TITLE: "article-title",
	SLUG: "article-slug",
	EXCERPT: "article-excerpt",
	BODY: "article-body",
	CATEGORY: "article-category",
	CATEGORIES: "article-categories",
	SERVICE: "article-service",
	TAGS: "article-tags",
	THUMBNAIL_ALT: "article-thumbnail-alt",
	META_TITLE: "article-meta-title",
	META_DESCRIPTION: "article-meta-description",
	WRITE_TAB: "write-tab",
	PREVIEW_TAB: "preview-tab",
	WRITE_PANEL: "article-write-panel",
	PREVIEW_PANEL: "article-preview-panel",
	PASSWORD: "admin-password",
} as const;

export const EDITOR_LIMIT = {
	TITLE: 160,
	SLUG: 100,
	EXCERPT: 500,
	CATEGORY: 80,
	ALT: 200,
	META_TITLE: 160,
	META_DESCRIPTION: 300,
} as const;

export const EDITOR_ROWS = {
	EXCERPT: 3,
	BODY: 24,
	ALT: 2,
	META_DESCRIPTION: 3,
} as const;

export const THUMBNAIL_SIZES = "360px";

export const PASSWORD_AUTOCOMPLETE = "current-password";

export const INPUT_TYPE = {
	TEXT: "text",
	PASSWORD: "password",
} as const;
