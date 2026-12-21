import { z } from "zod";
import { PRODUCT_LIMIT } from "../constants";

const LOCAL_PATH = /^\/(?!\/)[^\s]*$/;
const HEX_COLOR = /^#[0-9a-fA-F]{3,8}$/;

export const localPathSchema = z
	.string()
	.trim()
	.max(PRODUCT_LIMIT.URL_MAX)
	.regex(LOCAL_PATH);

export const httpsUrlSchema = z
	.url({ protocol: /^https$/ })
	.max(PRODUCT_LIMIT.URL_MAX);

export const imageReferenceSchema = z.union([localPathSchema, httpsUrlSchema]);

export const deviceCaptureSchema = z.object({
	src: imageReferenceSchema,
	width: z.number().int().positive(),
	height: z.number().int().positive(),
});

export type TProductDeviceCapture = z.infer<typeof deviceCaptureSchema>;

export const productPreviewSchema = z.object({
	key: z.string().trim().min(1).max(PRODUCT_LIMIT.SLUG_MAX),
	name: z.string().trim().min(1).max(PRODUCT_LIMIT.NAME_MAX),
	path: z.string().trim().max(PRODUCT_LIMIT.URL_MAX),
	laptop: deviceCaptureSchema,
	tablet: deviceCaptureSchema,
	mobile: deviceCaptureSchema,
});

export type TProductPreview = z.infer<typeof productPreviewSchema>;

export const galleryImageSchema = z.object({
	src: imageReferenceSchema,
	alt: z.string().trim().max(PRODUCT_LIMIT.ALT_MAX),
	caption: z.string().trim().max(PRODUCT_LIMIT.CAPTION_MAX).optional(),
});

export type TProductGalleryImage = z.infer<typeof galleryImageSchema>;

export const paletteSwatchSchema = z.object({
	name: z.string().trim().min(1).max(PRODUCT_LIMIT.NAME_MAX),
	hex: z.string().regex(HEX_COLOR),
	role: z.string().trim().max(PRODUCT_LIMIT.CAPTION_MAX).optional(),
});

export type TProductPaletteSwatch = z.infer<typeof paletteSwatchSchema>;

export const labelListSchema = z
	.array(z.string().trim().min(1).max(PRODUCT_LIMIT.NAME_MAX))
	.max(PRODUCT_LIMIT.LIST_MAX);

export const previewListSchema = z
	.array(productPreviewSchema)
	.max(PRODUCT_LIMIT.LIST_MAX);

export const galleryListSchema = z
	.array(galleryImageSchema)
	.max(PRODUCT_LIMIT.LIST_MAX);

export const paletteListSchema = z
	.array(paletteSwatchSchema)
	.max(PRODUCT_LIMIT.LIST_MAX);
