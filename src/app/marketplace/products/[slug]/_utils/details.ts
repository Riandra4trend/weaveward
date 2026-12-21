import { A, O, pipe, S } from "@mobily/ts-belt";
import {
	ASSET_STATUS,
	PURCHASE_OPTION,
	type TPurchaseOption,
} from "@/lib/marketplace/constants/product";
import type {
	TStorefrontFile,
	TStorefrontOption,
	TStorefrontProduct,
} from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";

export type TFileFormat = {
	option: TPurchaseOption;
	label: string;
};

type TFileUnit = {
	unit: string;
	bytes: number;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;
const UNIT_LOCALE = "en";
const UNIT_STYLE = "unit";
const UNIT_DISPLAY = "short";
const PARAGRAPH_BREAK = /\n\s*\n/;

const FILE_UNITS: readonly TFileUnit[] = [
	{ unit: "gigabyte", bytes: 1_000_000_000 },
	{ unit: "megabyte", bytes: 1_000_000 },
	{ unit: "kilobyte", bytes: 1_000 },
	{ unit: "byte", bytes: 1 },
];

export const formatFileSize = (sizeBytes: number): string => {
	const scale = O.getWithDefault(
		A.find(FILE_UNITS, (entry: TFileUnit): boolean => sizeBytes >= entry.bytes),
		{ unit: "byte", bytes: 1 },
	);
	return new Intl.NumberFormat(UNIT_LOCALE, {
		style: UNIT_STYLE,
		unit: scale.unit,
		unitDisplay: UNIT_DISPLAY,
		maximumFractionDigits: 1,
	}).format(sizeBytes / scale.bytes);
};

export const descriptionParagraphs = (description: string): readonly string[] =>
	pipe(description.split(PARAGRAPH_BREAK), A.map(S.trim), A.reject(S.isEmpty));

const formatLabel = (format: string, file: TStorefrontFile): string =>
	file.sizeBytes === null
		? format
		: PRODUCT.FORMAT_WITH_SIZE(format, formatFileSize(file.sizeBytes));

const isOffered = (
	options: readonly TStorefrontOption[],
	option: TPurchaseOption,
): boolean =>
	A.some(
		options,
		(entry: TStorefrontOption): boolean =>
			entry.option === option && entry.assetStatus !== ASSET_STATUS.UNAVAILABLE,
	);

export const fileFormats = (
	product: Pick<TStorefrontProduct, "options" | "designFile" | "sourceFile">,
): readonly TFileFormat[] =>
	A.filter(
		[
			{
				option: PURCHASE_OPTION.DESIGN,
				label: formatLabel(PRODUCT.FORMAT_DESIGN, product.designFile),
			},
			{
				option: PURCHASE_OPTION.SOURCE,
				label: formatLabel(PRODUCT.FORMAT_SOURCE, product.sourceFile),
			},
		],
		(format: TFileFormat): boolean => isOffered(product.options, format.option),
	);
