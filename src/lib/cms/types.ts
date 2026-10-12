import type { TCmsArticleStatus, TCmsMediaMime } from "./constants";

export type TCmsArticle = {
	id: string;
	version: number;
	title: string;
	slug: string;
	bodyMarkdown: string;
	excerpt: string;
	category: string;
	tags: string[];
	service: string;
	thumbnail: string;
	thumbnailAlt: string;
	metaTitle: string;
	metaDescription: string;
	status: TCmsArticleStatus;
	publishedAt: string | null;
	updatedAt: string;
	date: string;
	topicYear?: number;
	sourceSlug?: string;
};

export type TCmsOverride = {
	id: string;
	slug: string;
	sourceSlug?: string;
	version: number;
	deleted: boolean;
	updatedAt: string;
	article: TCmsArticle | null;
};

export type TCmsMedia = {
	id: string;
	mimeType: TCmsMediaMime;
	bytes: Uint8Array;
	createdAt: string;
};

export type TCmsMediaMetadata = Omit<TCmsMedia, "bytes">;

export type TCmsSession = {
	id: string;
	exp: number;
	iat: number;
};

export type TCmsAdminState = {
	configured: boolean;
	authenticated: boolean;
};

export type TCmsLoginResult = {
	token: string;
	expiresAt: string;
};

export type TCmsUpload = {
	id: string;
	url: string;
	mimeType: TCmsMediaMime;
	maxBytes: number;
};

export type TCmsTocEntry = {
	id: string;
	text: string;
};

export type TCmsPreview = {
	html: string;
	toc: TCmsTocEntry[];
};

export type TCmsArticlesBody = {
	articles: TCmsArticle[];
};

export type TCmsArticleBody = {
	article: TCmsArticle;
};
