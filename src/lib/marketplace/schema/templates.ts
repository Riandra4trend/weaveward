import { z } from "zod";
import { CATEGORY_SLUG, PRODUCT_LIMIT } from "../constants";
import {
	deviceCaptureSchema,
	httpsUrlSchema,
	labelListSchema,
	paletteListSchema,
} from "./media";
import { slugSchema } from "./product";
import { fileKeySchema } from "../storage/key";

export const templatePageSchema = z.object({
	key: slugSchema,
	name: z.string().trim().min(1).max(PRODUCT_LIMIT.NAME_MAX),
	path: z.string().trim().max(PRODUCT_LIMIT.URL_MAX),
	laptop: deviceCaptureSchema,
	tablet: deviceCaptureSchema,
	mobile: deviceCaptureSchema,
});

export type TTemplatePage = z.infer<typeof templatePageSchema>;

export const templateTypographySchema = z.object({
	heading: z.string().trim().min(1).max(PRODUCT_LIMIT.NAME_MAX),
	body: z.string().trim().min(1).max(PRODUCT_LIMIT.NAME_MAX),
});

export const templateEntrySchema = z.object({
	slug: slugSchema,
	name: z.string().trim().min(1).max(PRODUCT_LIMIT.NAME_MAX),
	category: z.enum(CATEGORY_SLUG),
	tagline: z.string().trim().max(PRODUCT_LIMIT.TAGLINE_MAX),
	summary: z.string().trim().max(PRODUCT_LIMIT.DESCRIPTION_MAX),
	highlights: labelListSchema.default([]),
	palette: paletteListSchema.default([]),
	typography: templateTypographySchema,
	stack: labelListSchema.default([]),
	pages: z.array(templatePageSchema).min(1).max(PRODUCT_LIMIT.LIST_MAX),
	liveUrl: httpsUrlSchema,
	figmaUrl: httpsUrlSchema.optional(),
	designObjectKey: fileKeySchema.optional(),
	sourceObjectKey: fileKeySchema.optional(),
});

export type TTemplateEntry = z.infer<typeof templateEntrySchema>;

export const templatesManifestSchema = z.object({
	templates: z.array(templateEntrySchema),
});

export type TTemplatesManifest = z.infer<typeof templatesManifestSchema>;
