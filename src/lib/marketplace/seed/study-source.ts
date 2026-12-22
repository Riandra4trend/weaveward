import { A } from "@mobily/ts-belt";
import { z } from "zod";
import { PORTFOLIO_GROUP } from "@/content/case-study-types";
import { CATEGORY_SLUG, type TCategorySlug } from "../constants";

export const SEED_STUDY = {
	EXCLUDED: [
		"it-skill-meter-ai-interview-practice",
		"competition-management-system",
	],
	CO_FOUNDER_APPROVAL: [
		"rukisa-wedding-photo-sharing",
		"continuum-knowledge-resilience",
	],
	FIGMA_PROVENANCE: ["fusera-copier-parts-app"],
	BUSINESS_APP_PRICING: [
		"fusera-copier-parts-app",
		"etalasa-pos-erp",
		"omzeta-sales-erp",
		"rangkula-crm-sales-pipeline",
	],
	SHOWCASE_SOURCE_PREFIX:
		"https://github.com/Riandra4trend/weaveward-showcase/",
} as const;

export const PORTFOLIO_GROUP_CATEGORY: Readonly<Record<string, TCategorySlug>> =
	{
		[PORTFOLIO_GROUP.ECOMMERCE]: CATEGORY_SLUG.ECOMMERCE,
		[PORTFOLIO_GROUP.TRAVEL_BOOKING]: CATEGORY_SLUG.BOOKING,
		[PORTFOLIO_GROUP.BUSINESS_WEBSITES]: CATEGORY_SLUG.BUSINESS_WEBSITE,
		[PORTFOLIO_GROUP.THREE_D_EXPERIENCES]: CATEGORY_SLUG.THREE_D_EXPERIENCE,
		[PORTFOLIO_GROUP.BUSINESS_SYSTEMS]: CATEGORY_SLUG.BUSINESS_APP,
	};

const text = z.string().catch("");
const optionalText = z.string().optional().catch(undefined);
const strings = z.array(z.string()).catch([]);

const captureSourceSchema = z.object({
	src: z.string(),
	width: z.number().int().positive(),
	height: z.number().int().positive(),
});

export const studyPageDesignSchema = z.object({
	page: z.string().min(1),
	path: z.string(),
	laptop: captureSourceSchema,
	tablet: captureSourceSchema,
	mobile: captureSourceSchema,
});

export type TStudyPageDesign = z.infer<typeof studyPageDesignSchema>;

export const studyGallerySchema = z.object({
	src: z.string(),
	alt: z.string().catch(""),
	caption: z.string().optional().catch(undefined),
});

export type TStudyGalleryImage = z.infer<typeof studyGallerySchema>;

export const studySwatchSchema = z.object({
	name: z.string().min(1),
	hex: z.string().min(1),
	role: z.string().optional().catch(undefined),
});

export type TStudySwatch = z.infer<typeof studySwatchSchema>;

const listOf = <T extends z.ZodType>(item: T): z.ZodType<z.infer<T>[]> =>
	z
		.array(z.unknown())
		.catch([])
		.transform((values: unknown[]): z.infer<T>[] => [
			...A.filterMap(values, (value: unknown): z.infer<T> | undefined => {
				const parsed = item.safeParse(value);
				return parsed.success ? parsed.data : undefined;
			}),
		]);

export const studySourceSchema = z.object({
	slug: z.string().min(1),
	project: text,
	title: text,
	summary: text,
	industrySlug: optionalText,
	services: strings,
	portfolioGroup: optionalText,
	stack: strings,
	featured: z.boolean().catch(false),
	order: z.number().int().catch(0),
	cover: optionalText,
	liveUrl: optionalText,
	sourceUrl: optionalText,
	designPalette: listOf(studySwatchSchema),
	gallery: listOf(studyGallerySchema),
	pageDesigns: listOf(studyPageDesignSchema),
});

export type TStudySource = z.infer<typeof studySourceSchema>;

export const generatedContentSchema = z.object({
	work: z.array(z.object({ data: z.unknown() })),
	assets: z.array(z.string()),
});

export type TGeneratedContent = z.infer<typeof generatedContentSchema>;
