import { A } from "@mobily/ts-belt";
import {
	shareOf,
	type TAdminOverview,
	type TSalesSlice,
} from "@/lib/marketplace/admin";
import type {
	TLicenseTier,
	TPurchaseOption,
} from "@/lib/marketplace/constants";
import { licenseLabel, optionLabel } from "../_utils/labels";

const PERCENT = 100;

export type TBarRow = {
	key: string;
	label: string;
	revenueIdr: number;
	units: number;
	percent: number;
};

export type TOverviewSales = {
	topProducts: readonly TBarRow[];
	byOption: readonly TBarRow[];
	byLicense: readonly TBarRow[];
};

const toBarRows = <TKey extends string>(
	slices: readonly TSalesSlice<TKey>[],
	whole: number,
	labelOf: (slice: TSalesSlice<TKey>) => string,
): readonly TBarRow[] =>
	A.map(
		slices,
		(slice: TSalesSlice<TKey>): TBarRow => ({
			key: slice.key,
			label: labelOf(slice),
			revenueIdr: slice.revenueIdr,
			units: slice.units,
			percent: Math.round(shareOf(slice.revenueIdr, whole) * PERCENT),
		}),
	);

export const overviewSales = (overview: TAdminOverview): TOverviewSales => {
	const whole = A.reduce(
		overview.byOption,
		0,
		(sum: number, slice: TSalesSlice<TPurchaseOption>): number =>
			sum + slice.revenueIdr,
	);
	return {
		topProducts: toBarRows(
			overview.topProducts,
			whole,
			(slice: TSalesSlice<string>): string => slice.label,
		),
		byOption: toBarRows(
			overview.byOption,
			whole,
			(slice: TSalesSlice<TPurchaseOption>): string => optionLabel(slice.key),
		),
		byLicense: toBarRows(
			overview.byLicense,
			whole,
			(slice: TSalesSlice<TLicenseTier>): string => licenseLabel(slice.key),
		),
	};
};
