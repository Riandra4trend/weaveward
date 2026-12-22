import { A, D } from "@mobily/ts-belt";
import {
	productRenameSql,
	type TProductRename,
} from "../../src/lib/marketplace/seed/rename";
import type { TSeedProduct } from "../../src/lib/marketplace/seed/plan";
import { sqlLiteral } from "../../src/lib/marketplace/seed/sql";
import { RENAMED_PRODUCT_SLUG } from "../../src/shared/renamed-slugs";
import {
	EXIT_FAILURE,
	errorText,
	FIRST_ARGUMENT,
	flagValue,
	targetOf,
} from "./cli.mjs";
import { openBackend, type TFilesBackend } from "./files-backend.mjs";
import { slugRowSchema } from "./files-store.mjs";
import { SEED_TARGET } from "./messages.mjs";
import { RENAME_FLAG, RENAME_MESSAGE } from "./rename-messages.mjs";
import { buildSeedPlan, readTemplates } from "./seed-source.mjs";

type TSlugCounts = { pending: number; renamed: number };

const LIST_SEPARATOR = ", ";
const LOCAL_TRANSACTION = { BEGIN: "BEGIN IMMEDIATE;\n", COMMIT: "COMMIT;" };

const plannedRenames = (
	plan: readonly TSeedProduct[],
): readonly TProductRename[] =>
	A.map(D.toPairs(RENAMED_PRODUCT_SLUG), ([from, to]): TProductRename => {
		const product = A.find(
			plan,
			(seed: TSeedProduct): boolean => seed.input.slug === to,
		);
		if (!product) {
			throw new Error(RENAME_MESSAGE.MISSING_NAME(to));
		}
		return { from, to, name: product.input.name };
	});

const slugsIn = (slugs: readonly string[]): string =>
	`SELECT slug FROM mp_products WHERE slug IN (${A.join(A.map(slugs, sqlLiteral), LIST_SEPARATOR)})`;

const countSlugs = async (
	backend: TFilesBackend,
	renames: readonly TProductRename[],
): Promise<TSlugCounts> => {
	const present = A.map(
		await backend.query(
			slugsIn([
				...A.map(renames, (rename): string => rename.from),
				...A.map(renames, (rename): string => rename.to),
			]),
		),
		(row: unknown): string => slugRowSchema.parse(row).slug,
	);
	const counted = (slugs: readonly string[]): number =>
		A.length(
			A.filter(present, (slug: string): boolean => A.includes(slugs, slug)),
		);
	return {
		pending: counted(A.map(renames, (rename): string => rename.from)),
		renamed: counted(A.map(renames, (rename): string => rename.to)),
	};
};

const run = async (): Promise<void> => {
	const args = A.sliceToEnd(process.argv, FIRST_ARGUMENT);
	if (A.includes(args, RENAME_FLAG.HELP)) {
		console.log(RENAME_MESSAGE.USAGE);
		return;
	}
	const target = targetOf(flagValue(args, RENAME_FLAG.TARGET));
	const renames = plannedRenames(await buildSeedPlan(await readTemplates()));
	console.log(RENAME_MESSAGE.PLAN(A.length(renames)));
	const backend = await openBackend(target);
	try {
		const before = await countSlugs(backend, renames);
		console.log(RENAME_MESSAGE.BEFORE(before.pending, before.renamed));
		const sql = productRenameSql(renames, Date.now());
		await backend.execute(
			target === SEED_TARGET.LOCAL
				? `${LOCAL_TRANSACTION.BEGIN}${sql}${LOCAL_TRANSACTION.COMMIT}`
				: sql,
		);
		const after = await countSlugs(backend, renames);
		console.log(RENAME_MESSAGE.AFTER(after.pending, after.renamed));
	} finally {
		backend.close();
	}
};

run().catch((error: unknown): void => {
	console.error(RENAME_MESSAGE.FAILED(errorText(error)));
	process.exitCode = EXIT_FAILURE;
});
