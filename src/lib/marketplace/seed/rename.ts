import { A } from "@mobily/ts-belt";
import { sqlLiteral } from "./sql";

export type TProductRename = {
	from: string;
	to: string;
	name: string;
};

const STATEMENT_SEPARATOR = ";\n";

const unsoldDuplicateOf = (rename: TProductRename): string =>
	`slug = ${sqlLiteral(rename.to)} AND EXISTS (SELECT 1 FROM mp_products WHERE slug = ${sqlLiteral(rename.from)}) AND id NOT IN (SELECT product_id FROM mp_order_items) AND id NOT IN (SELECT product_id FROM mp_entitlements)`;

export const productRenameStatements = (
	rename: TProductRename,
	now: number,
): readonly string[] => [
	`DELETE FROM mp_prices WHERE product_id IN (SELECT id FROM mp_products WHERE ${unsoldDuplicateOf(rename)})`,
	`DELETE FROM mp_product_releases WHERE product_id IN (SELECT id FROM mp_products WHERE ${unsoldDuplicateOf(rename)})`,
	`DELETE FROM mp_products WHERE ${unsoldDuplicateOf(rename)}`,
	`UPDATE mp_products SET slug = ${sqlLiteral(rename.to)}, name = ${sqlLiteral(rename.name)}, study_slug = CASE WHEN study_slug = ${sqlLiteral(rename.from)} THEN ${sqlLiteral(rename.to)} ELSE study_slug END, updated_at = ${sqlLiteral(now)} WHERE slug = ${sqlLiteral(rename.from)}`,
];

export const productRenameSql = (
	renames: readonly TProductRename[],
	now: number,
): string =>
	`${A.join(
		A.flat(
			A.map(renames, (rename: TProductRename): readonly string[] =>
				productRenameStatements(rename, now),
			),
		),
		STATEMENT_SEPARATOR,
	)}${STATEMENT_SEPARATOR}`;
