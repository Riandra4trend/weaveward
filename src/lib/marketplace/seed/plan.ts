import { A, O, pipe, S } from "@mobily/ts-belt";
import { SERVICE_SLUG } from "@/content/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ASSET_STATUS,
	CATEGORY_SLUG,
	DEFAULT_PRICES_IDR,
	PRICE_PROFILE,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	type TCategorySlug,
	type TPriceProfile,
	type TPurchaseOption,
} from "../constants";
import type { TPricingAssets } from "../pricing";
import type { TProductGalleryImage, TProductPreview } from "../schema/media";
import { productInputSchema, type TProductInput } from "../schema/product";
import {
	PORTFOLIO_GROUP_CATEGORY,
	SEED_STUDY,
	type TStudyGalleryImage,
	type TStudyPageDesign,
	type TStudySource,
} from "./study-source";
import { anyPurchasable, seedNotes } from "./notes";

export type TSeedProduct = {
	input: TProductInput;
	prices: Readonly<Record<TPurchaseOption, number>>;
};

const CAPTURE_KEY = /([^/]+)-laptop\.[a-z0-9]+$/;
const SEED = MARKETPLACE_MESSAGE.SEED;

const listed = (values: readonly string[], slug: string): boolean =>
	A.includes(values, slug);

export const isMarketplaceStudy = (study: TStudySource): boolean =>
	A.some(
		study.services,
		(service: string): boolean =>
			service === SERVICE_SLUG.WEB_APPS ||
			service === SERVICE_SLUG.WEBSITE_DEVELOPMENT,
	) && !listed(SEED_STUDY.EXCLUDED, study.slug);

export const studyCategory = (study: TStudySource): TCategorySlug =>
	O.getWithDefault(
		O.fromNullable(PORTFOLIO_GROUP_CATEGORY[study.portfolioGroup ?? ""]),
		A.includes(study.services, SERVICE_SLUG.BUSINESS_SYSTEMS)
			? CATEGORY_SLUG.BUSINESS_APP
			: CATEGORY_SLUG.WEB_APPLICATION,
	);

export const priceProfileFor = (
	slug: string,
	category: TCategorySlug,
): TPriceProfile =>
	listed(SEED_STUDY.BUSINESS_APP_PRICING, slug) ||
	category === CATEGORY_SLUG.BUSINESS_APP ||
	category === CATEGORY_SLUG.WEB_APPLICATION
		? PRICE_PROFILE.BUSINESS_APP
		: PRICE_PROFILE.WEBSITE;

const isShowcase = (study: TStudySource): boolean =>
	S.startsWith(study.sourceUrl ?? "", SEED_STUDY.SHOWCASE_SOURCE_PREFIX);

const previewKey = (design: TStudyPageDesign, index: number): string =>
	pipe(
		S.match(design.laptop.src, CAPTURE_KEY),
		O.flatMap(
			(groups: readonly string[]): O.Option<string> =>
				O.fromNullable(groups[1]),
		),
		O.getWithDefault(String(index + 1)),
	);

export const studyPreview = (
	designs: readonly TStudyPageDesign[],
): TProductPreview[] => [
	...A.mapWithIndex(
		designs,
		(index: number, design: TStudyPageDesign): TProductPreview => ({
			key: previewKey(design, index),
			name: design.page,
			path: design.path,
			laptop: design.laptop,
			tablet: design.tablet,
			mobile: design.mobile,
		}),
	),
];

const existingGallery = (
	gallery: readonly TStudyGalleryImage[],
	assets: ReadonlySet<string>,
): TProductGalleryImage[] => [
	...A.filter(gallery, (image: TStudyGalleryImage): boolean =>
		assets.has(image.src),
	),
];

const studyNotes = (study: TStudySource, files: TPricingAssets): string =>
	seedNotes({
		files,
		extra: [
			...(listed(SEED_STUDY.CO_FOUNDER_APPROVAL, study.slug)
				? [SEED.CO_FOUNDER_APPROVAL]
				: []),
			listed(SEED_STUDY.FIGMA_PROVENANCE, study.slug)
				? SEED.FIGMA_PROVENANCE
				: SEED.FIGMA_PENDING,
			isShowcase(study) ? SEED.SHOWCASE_PACKAGE : SEED.PRIVATE_SOURCE,
		],
	});

export const studySeedProduct = (
	study: TStudySource,
	assets: ReadonlySet<string>,
): TSeedProduct => {
	const category = studyCategory(study);
	const figmaStatus = listed(SEED_STUDY.FIGMA_PROVENANCE, study.slug)
		? ASSET_STATUS.REVIEW
		: ASSET_STATUS.PENDING;
	const sourceStatus = isShowcase(study)
		? ASSET_STATUS.AVAILABLE
		: ASSET_STATUS.UNAVAILABLE;
	const files: TPricingAssets = {
		figmaStatus,
		sourceStatus,
		designObjectKey: null,
		sourceObjectKey: null,
	};
	const publishable =
		anyPurchasable(files) &&
		!listed(SEED_STUDY.CO_FOUNDER_APPROVAL, study.slug);
	return {
		prices: DEFAULT_PRICES_IDR[priceProfileFor(study.slug, category)],
		input: productInputSchema.parse({
			slug: study.slug,
			name: study.project || study.title,
			tagline: study.title,
			description: study.summary,
			categorySlug: category,
			source: PRODUCT_SOURCE.EXISTING,
			studySlug: study.slug,
			status: publishable ? PRODUCT_STATUS.PUBLISHED : PRODUCT_STATUS.DRAFT,
			featured: study.featured,
			sortOrder: study.order,
			thumbnail: study.cover && assets.has(study.cover) ? study.cover : null,
			preview: studyPreview(study.pageDesigns),
			gallery: existingGallery(study.gallery, assets),
			liveDemoUrl: study.liveUrl ?? null,
			figmaStatus,
			sourceStatus,
			repoUrl: isShowcase(study) ? (study.sourceUrl ?? null) : null,
			stack: study.stack,
			tags: pipe(
				[
					...study.services,
					...(study.industrySlug ? [study.industrySlug] : []),
				],
				A.uniq,
			),
			palette: study.designPalette,
			reviewNotes: studyNotes(study, files),
		}),
	};
};
