import { A, pipe } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ASSET_STATUS,
	PRODUCT_STATUS,
	PURCHASE_OPTION,
	PURCHASE_OPTIONS,
	type TProductStatus,
	type TPurchaseOption,
} from "../constants";
import { marketplaceInvalid } from "../errors";
import { optionPrice, type TPricingAssets } from "../pricing";
import type { TMarketplacePrice } from "../schema/product";
import { ADMIN_UPLOAD_KIND, type TAdminAssetKind } from "./constants";

export const OPTION_GAP = {
	FIGMA_STATUS: "figma_status",
	DESIGN_FILE: "design_file",
	SOURCE_STATUS: "source_status",
	SOURCE_FILE: "source_file",
	PRICE: "price",
} as const;

export type TOptionGap = (typeof OPTION_GAP)[keyof typeof OPTION_GAP];

export type TOptionReadiness = {
	option: TPurchaseOption;
	gaps: TOptionGap[];
	purchasable: boolean;
};

export type TPriceAmounts = Pick<TMarketplacePrice, "option" | "amountIdr">;

const MESSAGE = MARKETPLACE_MESSAGE.ADMIN_ERROR;
const STATUS_FIELD = "status";
const SENTENCE_SEPARATOR = " ";

const gapWhen = (missing: boolean, gap: TOptionGap): TOptionGap[] =>
	missing ? [gap] : [];

const designGaps = (assets: TPricingAssets): TOptionGap[] => [
	...gapWhen(
		assets.figmaStatus !== ASSET_STATUS.AVAILABLE,
		OPTION_GAP.FIGMA_STATUS,
	),
	...gapWhen(assets.designObjectKey === null, OPTION_GAP.DESIGN_FILE),
];

const sourceGaps = (assets: TPricingAssets): TOptionGap[] => [
	...gapWhen(
		assets.sourceStatus !== ASSET_STATUS.AVAILABLE,
		OPTION_GAP.SOURCE_STATUS,
	),
	...gapWhen(assets.sourceObjectKey === null, OPTION_GAP.SOURCE_FILE),
];

const assetGaps = (
	assets: TPricingAssets,
	option: TPurchaseOption,
): TOptionGap[] =>
	match(option)
		.with(PURCHASE_OPTION.DESIGN, (): TOptionGap[] => designGaps(assets))
		.with(PURCHASE_OPTION.SOURCE, (): TOptionGap[] => sourceGaps(assets))
		.with(PURCHASE_OPTION.BUNDLE, (): TOptionGap[] => [
			...designGaps(assets),
			...sourceGaps(assets),
		])
		.exhaustive();

export const optionReadiness = (
	assets: TPricingAssets,
	prices: readonly TPriceAmounts[],
): TOptionReadiness[] => [
	...A.map(PURCHASE_OPTIONS, (option: TPurchaseOption): TOptionReadiness => {
		const gaps = [
			...assetGaps(assets, option),
			...gapWhen(
				optionPrice(prices as readonly TMarketplacePrice[], option) === null,
				OPTION_GAP.PRICE,
			),
		];
		return { option, gaps, purchasable: A.isEmpty(gaps) };
	}),
];

export const isPublishable = (
	assets: TPricingAssets,
	prices: readonly TPriceAmounts[],
): boolean =>
	A.some(
		optionReadiness(assets, prices),
		(readiness: TOptionReadiness): boolean => readiness.purchasable,
	);

export const optionLabel = (option: TPurchaseOption): string =>
	match(option)
		.with(PURCHASE_OPTION.DESIGN, (): string => MESSAGE.OPTION_DESIGN)
		.with(PURCHASE_OPTION.SOURCE, (): string => MESSAGE.OPTION_SOURCE)
		.with(PURCHASE_OPTION.BUNDLE, (): string => MESSAGE.OPTION_BUNDLE)
		.exhaustive();

export const gapLabel = (gap: TOptionGap): string =>
	match(gap)
		.with(OPTION_GAP.FIGMA_STATUS, (): string => MESSAGE.GAP_FIGMA_STATUS)
		.with(OPTION_GAP.DESIGN_FILE, (): string => MESSAGE.GAP_DESIGN_FILE)
		.with(OPTION_GAP.SOURCE_STATUS, (): string => MESSAGE.GAP_SOURCE_STATUS)
		.with(OPTION_GAP.SOURCE_FILE, (): string => MESSAGE.GAP_SOURCE_FILE)
		.with(OPTION_GAP.PRICE, (): string => MESSAGE.GAP_PRICE)
		.exhaustive();

export const readinessSentence = (readiness: TOptionReadiness): string =>
	`${optionLabel(readiness.option)}${MESSAGE.GAP_INTRO}${pipe(
		readiness.gaps,
		A.map(gapLabel),
		A.join(MESSAGE.GAP_SEPARATOR),
	)}${MESSAGE.SENTENCE_END}`;

export const publishBlockExplanation = (
	readiness: readonly TOptionReadiness[],
): string =>
	pipe(
		[MESSAGE.PUBLISH_BLOCKED, ...A.map(readiness, readinessSentence)],
		A.join(SENTENCE_SEPARATOR),
	);

export const assertStatusAllowed = (
	status: TProductStatus,
	assets: TPricingAssets,
	prices: readonly TPriceAmounts[],
): void => {
	if (status !== PRODUCT_STATUS.PUBLISHED || isPublishable(assets, prices)) {
		return;
	}
	throw marketplaceInvalid(
		publishBlockExplanation(optionReadiness(assets, prices)),
		{ [STATUS_FIELD]: MESSAGE.PUBLISH_BLOCKED_FIELD },
	);
};

export const assetRemovalBlocked = (
	status: TProductStatus,
	assets: TPricingAssets,
	prices: readonly TPriceAmounts[],
	kind: TAdminAssetKind,
): boolean =>
	status === PRODUCT_STATUS.PUBLISHED &&
	!isPublishable(
		kind === ADMIN_UPLOAD_KIND.DESIGN
			? { ...assets, designObjectKey: null }
			: { ...assets, sourceObjectKey: null },
		prices,
	);
