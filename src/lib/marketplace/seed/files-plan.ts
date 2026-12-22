import { A, pipe, S } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ASSET_STATUS,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	PURCHASE_OPTIONS,
	type TAssetStatus,
	type TProductSource,
	type TProductStatus,
	type TPurchaseOption,
} from "../constants";
import { isOptionAvailable } from "../pricing";
import { DELIVERABLE_KIND, showcaseSlugFromSource } from "./files";
import { SEED_STUDY } from "./study-source";

export type TFileProductRow = {
	slug: string;
	source: TProductSource;
	status: TProductStatus;
	repoUrl: string | null;
	figmaUrl: string | null;
	figmaStatus: TAssetStatus;
	sourceStatus: TAssetStatus;
	designObjectKey: string | null;
	designFileSize: number | null;
	sourceObjectKey: string | null;
	sourceFileSize: number | null;
	reviewNotes: string;
	pricedOptions: readonly TPurchaseOption[];
};

export type TStoredDeliverable = {
	key: string;
	size: number;
};

export type TProductDeliverables = {
	design: TStoredDeliverable | null;
	source: TStoredDeliverable | null;
	exportFigmaUrl: string | null;
};

export type TFilesUpdate = {
	product: TFileProductRow;
	publishable: boolean;
	blocked: boolean;
};

const SEED = MARKETPLACE_MESSAGE.SEED;
const WHITESPACE = /\s+/g;

const DESIGN_NOTES: readonly string[] = [
	SEED.DESIGN_FILE_MISSING,
	SEED.TEMPLATE_DESIGN_PENDING,
	SEED.FIGMA_PENDING,
];

const SOURCE_NOTES: readonly string[] = [
	SEED.SOURCE_FILE_MISSING,
	SEED.TEMPLATE_SOURCE_PENDING,
];

export const packageSlugFor = (product: TFileProductRow): string | null =>
	product.source === PRODUCT_SOURCE.TEMPLATE
		? product.slug
		: showcaseSlugFromSource(product.repoUrl);

export const isPurchasable = (product: TFileProductRow): boolean =>
	A.some(
		PURCHASE_OPTIONS,
		(option: TPurchaseOption): boolean =>
			A.includes(product.pricedOptions, option) &&
			isOptionAvailable(product, option),
	);

export const isPublishBlocked = (product: TFileProductRow): boolean =>
	A.includes(SEED_STUDY.CO_FOUNDER_APPROVAL, product.slug) ||
	S.includes(product.reviewNotes, SEED.CO_FOUNDER_APPROVAL);

const withoutNotes = (notes: string, removed: readonly string[]): string =>
	pipe(
		A.reduce(removed, notes, (text: string, note: string): string =>
			S.replaceAll(text, note, ""),
		),
		S.replaceByRe(WHITESPACE, SEED.NOTE_SEPARATOR),
		S.trim,
	);

const clearedNotes = (
	product: TFileProductRow,
	deliverables: TProductDeliverables,
): string =>
	withoutNotes(product.reviewNotes, [
		...(deliverables.design ? DESIGN_NOTES : []),
		...(deliverables.source ? SOURCE_NOTES : []),
		...(isPurchasable(product) ? [SEED.NOTHING_PURCHASABLE] : []),
	]);

export const applyDeliverables = (
	product: TFileProductRow,
	deliverables: TProductDeliverables,
): TFilesUpdate => {
	const withFiles: TFileProductRow = {
		...product,
		figmaUrl:
			product.figmaUrl === deliverables.exportFigmaUrl
				? null
				: product.figmaUrl,
		...(deliverables.design
			? {
					designObjectKey: deliverables.design.key,
					designFileSize: deliverables.design.size,
					figmaStatus: A.includes(SEED_STUDY.FIGMA_PROVENANCE, product.slug)
						? ASSET_STATUS.REVIEW
						: ASSET_STATUS.AVAILABLE,
				}
			: {}),
		...(deliverables.source
			? {
					sourceObjectKey: deliverables.source.key,
					sourceFileSize: deliverables.source.size,
					sourceStatus: ASSET_STATUS.AVAILABLE,
				}
			: {}),
	};
	const updated: TFileProductRow = {
		...withFiles,
		reviewNotes: clearedNotes(withFiles, deliverables),
	};
	const blocked = isPublishBlocked(updated);
	return {
		product: updated,
		blocked,
		publishable:
			updated.status === PRODUCT_STATUS.DRAFT &&
			!blocked &&
			isPurchasable(updated),
	};
};

export const DELIVERABLE_KINDS = [
	DELIVERABLE_KIND.DESIGN,
	DELIVERABLE_KIND.SOURCE,
] as const;
