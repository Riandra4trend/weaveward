import { A, S } from "@mobily/ts-belt";
import { z } from "zod";
import {
	ASSET_STATUS,
	PRODUCT_SOURCE,
	PRODUCT_STATUS,
	PURCHASE_OPTIONS,
	type TPurchaseOption,
} from "../../src/lib/marketplace/constants/product";
import type { TFileProductRow } from "../../src/lib/marketplace/seed/files-plan";
import { sqlLiteral } from "../../src/lib/marketplace/seed/sql";

const PRICE_SEPARATOR = ",";

export const PRODUCT_SLUGS_SQL = "SELECT slug FROM mp_products";

export const PRODUCTS_SQL = `SELECT p.slug, p.source, p.status, p.repo_url, p.figma_url, p.figma_status, p.source_status, p.design_object_key, p.design_file_size, p.source_object_key, p.source_file_size, p.review_notes, (SELECT group_concat(pr.option, '${PRICE_SEPARATOR}') FROM mp_prices pr WHERE pr.product_id = p.id) AS priced FROM mp_products p ORDER BY p.source, p.slug`;

export const slugRowSchema = z.object({ slug: z.string() });

const nullableText = z.string().nullable();
const nullableSize = z.number().int().nonnegative().nullable();

export const productRowSchema = z
	.object({
		slug: z.string(),
		source: z.enum(PRODUCT_SOURCE),
		status: z.enum(PRODUCT_STATUS),
		repo_url: nullableText,
		figma_url: nullableText,
		figma_status: z.enum(ASSET_STATUS),
		source_status: z.enum(ASSET_STATUS),
		design_object_key: nullableText,
		design_file_size: nullableSize,
		source_object_key: nullableText,
		source_file_size: nullableSize,
		review_notes: z.string().nullable(),
		priced: nullableText,
	})
	.transform(
		(row): TFileProductRow => ({
			slug: row.slug,
			source: row.source,
			status: row.status,
			repoUrl: row.repo_url,
			figmaUrl: row.figma_url,
			figmaStatus: row.figma_status,
			sourceStatus: row.source_status,
			designObjectKey: row.design_object_key,
			designFileSize: row.design_file_size,
			sourceObjectKey: row.source_object_key,
			sourceFileSize: row.source_file_size,
			reviewNotes: row.review_notes ?? "",
			pricedOptions: A.filter(
				S.split(row.priced ?? "", PRICE_SEPARATOR),
				(option: string): option is TPurchaseOption =>
					A.includes(PURCHASE_OPTIONS, option),
			),
		}),
	);

export const productChanged = (
	before: TFileProductRow,
	after: TFileProductRow,
): boolean =>
	before.figmaUrl !== after.figmaUrl ||
	before.figmaStatus !== after.figmaStatus ||
	before.sourceStatus !== after.sourceStatus ||
	before.designObjectKey !== after.designObjectKey ||
	before.designFileSize !== after.designFileSize ||
	before.sourceObjectKey !== after.sourceObjectKey ||
	before.sourceFileSize !== after.sourceFileSize ||
	before.reviewNotes !== after.reviewNotes ||
	before.status !== after.status;

export const productUpdateSql = (
	product: TFileProductRow,
	now: number,
): string =>
	`UPDATE mp_products SET figma_url = ${sqlLiteral(product.figmaUrl)}, figma_status = ${sqlLiteral(product.figmaStatus)}, source_status = ${sqlLiteral(product.sourceStatus)}, design_object_key = ${sqlLiteral(product.designObjectKey)}, design_file_size = ${sqlLiteral(product.designFileSize)}, source_object_key = ${sqlLiteral(product.sourceObjectKey)}, source_file_size = ${sqlLiteral(product.sourceFileSize)}, review_notes = ${sqlLiteral(product.reviewNotes)}, status = ${sqlLiteral(product.status)}, published_at = CASE WHEN ${sqlLiteral(product.status)} = ${sqlLiteral(PRODUCT_STATUS.PUBLISHED)} AND published_at IS NULL THEN ${now} ELSE published_at END, updated_at = ${now} WHERE slug = ${sqlLiteral(product.slug)};`;
