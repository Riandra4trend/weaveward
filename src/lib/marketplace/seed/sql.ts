import { A, S } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import {
	PRODUCT_STATUS,
	PURCHASE_OPTIONS,
	type TPurchaseOption,
} from "../constants";
import type { TMarketplaceBinding } from "../database/types";
import {
	PRODUCT_WRITE_COLUMN_NAMES,
	PRODUCT_WRITE_COLUMNS,
	productWriteValues,
} from "../repository/product-row";
import type { TSeedProduct } from "./plan";

export type TSeedSqlOptions = {
	now: number;
	reset: boolean;
	newId: () => string;
};

const NULL_LITERAL = "NULL";
const QUOTE = "'";
const ESCAPED_QUOTE = "''";
const QUOTE_PATTERN = /'/g;
const LIST_SEPARATOR = ", ";
const STATEMENT_SEPARATOR = ";\n";

const SEED_OWNED_COLUMNS = [
	"study_slug",
	"thumbnail",
	"preview_json",
	"gallery_json",
	"live_demo_url",
	"repo_url",
	"stack_json",
	"tags_json",
	"palette_json",
] as const;

const FILE_COLUMNS: readonly string[] = [
	"design_object_key",
	"design_file_size",
	"source_object_key",
	"source_file_size",
];

export const sqlLiteral = (value: TMarketplaceBinding): string =>
	match(value)
		.with(P.number, (number: number): string => String(number))
		.with(
			P.string,
			(text: string): string =>
				`${QUOTE}${S.replaceByRe(text, QUOTE_PATTERN, ESCAPED_QUOTE)}${QUOTE}`,
		)
		.otherwise((): string => NULL_LITERAL);

const literals = (values: readonly TMarketplaceBinding[]): string =>
	A.join(A.map(values, sqlLiteral), LIST_SEPARATOR);

const excludedAssignments = (columns: readonly string[]): string =>
	A.join(
		A.map(
			columns,
			(column: string): string => `${column} = excluded.${column}`,
		),
		LIST_SEPARATOR,
	);

const keptFileAssignments = A.join(
	A.map(
		FILE_COLUMNS,
		(column: string): string =>
			`${column} = COALESCE(excluded.${column}, ${column})`,
	),
	LIST_SEPARATOR,
);

export const productUpsertSql = (
	seed: TSeedProduct,
	options: TSeedSqlOptions,
): string => {
	const published = seed.input.status === PRODUCT_STATUS.PUBLISHED;
	const updated = options.reset
		? A.reject(PRODUCT_WRITE_COLUMN_NAMES, (column: string): boolean =>
				A.includes(FILE_COLUMNS, column),
			)
		: SEED_OWNED_COLUMNS;
	const publishedAt = options.reset
		? `, published_at = CASE WHEN excluded.status = ${sqlLiteral(PRODUCT_STATUS.PUBLISHED)} AND published_at IS NULL THEN excluded.published_at ELSE published_at END`
		: "";
	return `INSERT INTO mp_products (id, ${PRODUCT_WRITE_COLUMNS}, popularity, created_at, updated_at, published_at) VALUES (${literals(
		[
			options.newId(),
			...productWriteValues(seed.input),
			0,
			options.now,
			options.now,
			published ? options.now : null,
		],
	)}) ON CONFLICT (slug) DO UPDATE SET ${excludedAssignments(updated)}, ${keptFileAssignments}, updated_at = excluded.updated_at${publishedAt}`;
};

export const priceUpsertSql = (
	slug: string,
	option: TPurchaseOption,
	amountIdr: number,
	options: TSeedSqlOptions,
): string =>
	`INSERT INTO mp_prices (id, product_id, option, amount_idr, created_at, updated_at) SELECT ${literals(
		[options.newId()],
	)}, id, ${literals([option, amountIdr, options.now, options.now])} FROM mp_products WHERE slug = ${sqlLiteral(slug)} ON CONFLICT (product_id, option) DO ${
		options.reset
			? "UPDATE SET amount_idr = excluded.amount_idr, updated_at = excluded.updated_at"
			: "NOTHING"
	}`;

export const seedStatements = (
	plan: readonly TSeedProduct[],
	options: TSeedSqlOptions,
): readonly string[] =>
	A.flat(
		A.map(plan, (seed: TSeedProduct): readonly string[] => [
			productUpsertSql(seed, options),
			...A.map(PURCHASE_OPTIONS, (option: TPurchaseOption): string =>
				priceUpsertSql(seed.input.slug, option, seed.prices[option], options),
			),
		]),
	);

export const seedSql = (
	plan: readonly TSeedProduct[],
	options: TSeedSqlOptions,
): string =>
	`${A.join(seedStatements(plan, options), STATEMENT_SEPARATOR)}${STATEMENT_SEPARATOR}`;
