import { A, O, pipe } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ASSET_STATUS,
	DEFAULT_PRICES_IDR,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	type TAssetStatus,
} from "../constants";
import type { TPricingAssets } from "../pricing";
import { productInputSchema } from "../schema/product";
import type { TTemplateEntry, TTemplatesManifest } from "../schema/templates";
import { anyPurchasable, seedNotes } from "./notes";
import {
	isMarketplaceStudy,
	priceProfileFor,
	studySeedProduct,
	type TSeedProduct,
} from "./plan";
import {
	studySourceSchema,
	type TGeneratedContent,
	type TStudySource,
} from "./study-source";

const SEED = MARKETPLACE_MESSAGE.SEED;

const assetStatus = (value: string | undefined): TAssetStatus =>
	value ? ASSET_STATUS.AVAILABLE : ASSET_STATUS.PENDING;

export const templateSeedProduct = (entry: TTemplateEntry): TSeedProduct => {
	const files: TPricingAssets = {
		figmaStatus: assetStatus(entry.designObjectKey),
		sourceStatus: assetStatus(entry.sourceObjectKey),
		designObjectKey: entry.designObjectKey ?? null,
		sourceObjectKey: entry.sourceObjectKey ?? null,
	};
	return {
		prices: DEFAULT_PRICES_IDR[priceProfileFor(entry.slug, entry.category)],
		input: productInputSchema.parse({
			slug: entry.slug,
			name: entry.name,
			tagline: entry.tagline,
			description: entry.summary,
			categorySlug: entry.category,
			source: PRODUCT_SOURCE.TEMPLATE,
			status: anyPurchasable(files)
				? PRODUCT_STATUS.PUBLISHED
				: PRODUCT_STATUS.DRAFT,
			thumbnail: O.toNullable(
				O.map(A.head(entry.pages), (page): string => page.laptop.src),
			),
			preview: entry.pages,
			liveDemoUrl: entry.liveUrl,
			figmaUrl: entry.figmaUrl ?? null,
			...files,
			stack: entry.stack,
			tags: [entry.category, ...entry.highlights],
			palette: entry.palette,
			reviewNotes: seedNotes({
				files,
				extra: [
					...(entry.designObjectKey ? [] : [SEED.TEMPLATE_DESIGN_PENDING]),
					...(entry.sourceObjectKey ? [] : [SEED.TEMPLATE_SOURCE_PENDING]),
				],
			}),
		}),
	};
};

export const studySources = (
	content: TGeneratedContent,
): readonly TStudySource[] =>
	A.filterMap(content.work, (document): TStudySource | undefined => {
		const parsed = studySourceSchema.safeParse(document.data);
		return parsed.success ? parsed.data : undefined;
	});

export const seedPlan = (
	content: TGeneratedContent,
	templates: TTemplatesManifest | null,
): readonly TSeedProduct[] => {
	const assets = new Set(content.assets);
	return [
		...pipe(
			studySources(content),
			A.filter(isMarketplaceStudy),
			A.map(
				(study: TStudySource): TSeedProduct => studySeedProduct(study, assets),
			),
		),
		...A.map(templates?.templates ?? [], templateSeedProduct),
	];
};
