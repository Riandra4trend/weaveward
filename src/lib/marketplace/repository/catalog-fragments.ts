import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	ASSET_STATUS,
	PURCHASE_OPTION,
	PURCHASE_OPTIONS,
	type TPurchaseOption,
} from "../constants";
import type { TMarketplaceBinding } from "../database/types";

export type TSqlFragment = {
	sql: string;
	values: TMarketplaceBinding[];
};

export const SQL_AND = " AND ";
export const SQL_OR = " OR ";

const PRODUCT_ALIAS = "p";
const PRICED_ALIAS = "priced";

const designReady = (alias: string): string =>
	`${alias}.figma_status = ? AND ${alias}.design_object_key IS NOT NULL`;

const sourceReady = (alias: string): string =>
	`${alias}.source_status = ? AND ${alias}.source_object_key IS NOT NULL`;

const availability = (option: TPurchaseOption, alias: string): TSqlFragment =>
	match(option)
		.with(
			PURCHASE_OPTION.DESIGN,
			(): TSqlFragment => ({
				sql: designReady(alias),
				values: [ASSET_STATUS.AVAILABLE],
			}),
		)
		.with(
			PURCHASE_OPTION.SOURCE,
			(): TSqlFragment => ({
				sql: sourceReady(alias),
				values: [ASSET_STATUS.AVAILABLE],
			}),
		)
		.with(
			PURCHASE_OPTION.BUNDLE,
			(): TSqlFragment => ({
				sql: `${designReady(alias)} AND ${sourceReady(alias)}`,
				values: [ASSET_STATUS.AVAILABLE, ASSET_STATUS.AVAILABLE],
			}),
		)
		.exhaustive();

export const joinFragments = (
	fragments: readonly TSqlFragment[],
	separator: string,
): TSqlFragment => ({
	sql: A.join(
		A.map(fragments, (fragment: TSqlFragment): string => fragment.sql),
		separator,
	),
	values: [
		...A.flat(
			A.map(
				fragments,
				(fragment: TSqlFragment): TMarketplaceBinding[] => fragment.values,
			),
		),
	],
});

const PRICED_OPTIONS = joinFragments(
	A.map(PURCHASE_OPTIONS, (option: TPurchaseOption): TSqlFragment => {
		const rule = availability(option, PRODUCT_ALIAS);
		return {
			sql: `(pr.option = ? AND ${rule.sql})`,
			values: [option, ...rule.values],
		};
	}),
	SQL_OR,
);

export const PRICED_PRODUCTS: TSqlFragment = {
	sql: `WITH priced AS (SELECT p.*, (SELECT MIN(pr.amount_idr) FROM mp_prices pr WHERE pr.product_id = p.id AND (${PRICED_OPTIONS.sql})) AS from_price_idr FROM mp_products p)`,
	values: PRICED_OPTIONS.values,
};

export const purchasable = (option: TPurchaseOption): TSqlFragment => {
	const rule = availability(option, PRICED_ALIAS);
	return {
		sql: `(${rule.sql} AND EXISTS (SELECT 1 FROM mp_prices pr WHERE pr.product_id = priced.id AND pr.option = ?))`,
		values: [...rule.values, option],
	};
};
