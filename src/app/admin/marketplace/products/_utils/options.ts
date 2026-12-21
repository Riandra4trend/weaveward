import { A } from "@mobily/ts-belt";
import {
	ASSET_STATUSES,
	PRODUCT_SOURCES,
	PRODUCT_STATUSES,
	type TAssetStatus,
	type TProductSource,
	type TProductStatus,
} from "@/lib/marketplace/constants";
import {
	assetStatusLabel,
	productStatusLabel,
	sourceLabel,
} from "../../_utils/labels";

export type TSelectOption = {
	value: string;
	label: string;
};

export type TCategoryOption = {
	slug: string;
	name: string;
};

export const SOURCE_OPTIONS: readonly TSelectOption[] = A.map(
	PRODUCT_SOURCES,
	(source: TProductSource): TSelectOption => ({
		value: source,
		label: sourceLabel(source),
	}),
);

export const ASSET_STATUS_OPTIONS: readonly TSelectOption[] = A.map(
	ASSET_STATUSES,
	(status: TAssetStatus): TSelectOption => ({
		value: status,
		label: assetStatusLabel(status),
	}),
);

export const STATUS_OPTIONS: readonly TSelectOption[] = A.map(
	PRODUCT_STATUSES,
	(status: TProductStatus): TSelectOption => ({
		value: status,
		label: productStatusLabel(status),
	}),
);

export const categoryOptions = (
	categories: readonly TCategoryOption[],
): readonly TSelectOption[] =>
	A.map(
		categories,
		(category: TCategoryOption): TSelectOption => ({
			value: category.slug,
			label: category.name,
		}),
	);

export const pickOption = <T extends string>(
	allowed: readonly T[],
	value: string,
	fallback: T,
): T => A.find(allowed, (option: T): boolean => option === value) ?? fallback;
