import { z } from "zod";
import { SERVICE_SLUGS } from "@/content/types";
import { CMS_MESSAGE } from "@/messages";
import { CMS_ARTICLE_STATUSES, CMS_MARKDOWN_MAX_LENGTH } from "./constants";

const NO_SERVICE = "";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const cmsArticleInputSchema = z.object({
	title: z.string().trim().min(3).max(160),
	slug: z
		.string()
		.trim()
		.regex(SLUG_PATTERN, CMS_MESSAGE.ERROR.SLUG_FORMAT)
		.min(3)
		.max(120),
	bodyMarkdown: z.string().min(20).max(CMS_MARKDOWN_MAX_LENGTH),
	excerpt: z.string().trim().min(10).max(500),
	category: z.string().trim().min(2).max(80),
	tags: z.array(z.string().trim().min(1).max(50)).max(15).default([]),
	service: z.enum([NO_SERVICE, ...SERVICE_SLUGS]).default(NO_SERVICE),
	thumbnail: z.string().max(500).default(""),
	thumbnailAlt: z.string().trim().max(200).default(""),
	metaTitle: z.string().trim().max(160).default(""),
	metaDescription: z.string().trim().max(300).default(""),
	status: z.enum(CMS_ARTICLE_STATUSES),
	topicYear: z.number().int().min(2000).max(2100).optional(),
	version: z.number().int().nonnegative().optional(),
	id: z.string().max(150).optional(),
	sourceSlug: z.string().max(120).optional(),
});

export type TCmsArticleInput = z.infer<typeof cmsArticleInputSchema>;

export const cmsLoginInputSchema = z.object({
	password: z.string().min(1).max(256),
});

export type TCmsLoginInput = z.infer<typeof cmsLoginInputSchema>;

export const cmsPreviewInputSchema = z.object({
	bodyMarkdown: z.string().max(CMS_MARKDOWN_MAX_LENGTH),
});

export type TCmsPreviewInput = z.infer<typeof cmsPreviewInputSchema>;

export const cmsDeleteInputSchema = z.object({
	version: z.number().int().nonnegative(),
});

export type TCmsDeleteInput = z.infer<typeof cmsDeleteInputSchema>;
