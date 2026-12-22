import { createHash, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { PRODUCT_STATUS } from "../../src/lib/marketplace/constants/product";
import {
	type TFileProductRow,
	type TFilesUpdate,
	type TStoredDeliverable,
	applyDeliverables,
	packageSlugFor,
} from "../../src/lib/marketplace/seed/files-plan";
import { seedSql } from "../../src/lib/marketplace/seed/sql";
import {
	EXIT_FAILURE,
	errorText,
	FIRST_ARGUMENT,
	flagValue,
	ROOT,
	targetOf,
} from "./cli.mjs";
import {
	openLocalBackend,
	openWranglerBackend,
	type TFilesBackend,
} from "./files-backend.mjs";
import { FILES_FLAG, FILES_MESSAGE } from "./files-messages.mjs";
import { packageFiles, type TPackageFile } from "./files-source.mjs";
import {
	PRODUCT_SLUGS_SQL,
	PRODUCTS_SQL,
	productChanged,
	productRowSchema,
	productUpdateSql,
	slugRowSchema,
} from "./files-store.mjs";
import { printTable, type TReportRow } from "./files-report.mjs";
import { SEED_TARGET, type TSeedTarget } from "./messages.mjs";
import { buildSeedPlan, readTemplates } from "./seed-source.mjs";

type TFilesOptions = {
	target: TSeedTarget;
	templatesRepo: string;
	publish: boolean;
};

const SHA256 = "sha256";
const HEX = "hex";
const DEFAULT_TEMPLATES_REPO = path.join("..", "weaveward-templates");

const parseOptions = (args: readonly string[]): TFilesOptions => ({
	target: targetOf(flagValue(args, FILES_FLAG.TARGET)),
	templatesRepo: path.resolve(
		ROOT,
		flagValue(args, FILES_FLAG.TEMPLATES_REPO) ?? DEFAULT_TEMPLATES_REPO,
	),
	publish: A.includes(args, FILES_FLAG.PUBLISH),
});

const openBackend = (target: TSeedTarget): Promise<TFilesBackend> =>
	match(target)
		.with(SEED_TARGET.LOCAL, (): Promise<TFilesBackend> => openLocalBackend())
		.with(
			SEED_TARGET.D1_LOCAL,
			async (): Promise<TFilesBackend> => openWranglerBackend(false),
		)
		.with(
			SEED_TARGET.D1_REMOTE,
			async (): Promise<TFilesBackend> => openWranglerBackend(true),
		)
		.exhaustive();

const seedMissingTemplates = async (backend: TFilesBackend): Promise<void> => {
	const templates = await readTemplates();
	const known = A.map(
		await backend.query(PRODUCT_SLUGS_SQL),
		(row: unknown): string => slugRowSchema.parse(row).slug,
	);
	const missing = A.reject(templates?.templates ?? [], (entry): boolean =>
		A.includes(known, entry.slug),
	);
	if (A.isEmpty(missing)) {
		return;
	}
	console.log(FILES_MESSAGE.SEEDING(A.length(missing)));
	await backend.execute(
		seedSql(await buildSeedPlan(templates), {
			now: Date.now(),
			reset: false,
			newId: randomUUID,
		}),
	);
};

const storeFile = async (
	backend: TFilesBackend,
	file: TPackageFile,
	currentKey: string | null,
	replaced: string[],
): Promise<TStoredDeliverable> => {
	const bytes = await readFile(file.path);
	const key = file.keyFor(createHash(SHA256).update(bytes).digest(HEX));
	if (key !== currentKey || !(await backend.objectStored(key))) {
		await backend.putObject({
			key,
			file: file.path,
			bytes,
			contentType: file.contentType,
		});
		console.log(FILES_MESSAGE.UPLOADED(key, bytes.length));
	}
	if (currentKey !== null && currentKey !== key && file.ownsKey(currentKey)) {
		replaced.push(currentKey);
	}
	return { key, size: bytes.length };
};

const updateProduct = async (
	backend: TFilesBackend,
	product: TFileProductRow,
	options: TFilesOptions,
	replaced: string[],
): Promise<TFilesUpdate> => {
	const files = await packageFiles(
		options.templatesRepo,
		product,
		packageSlugFor(product),
	);
	const update = applyDeliverables(product, {
		exportFigmaUrl: files.exportFigmaUrl,
		design: files.design
			? await storeFile(
					backend,
					files.design,
					product.designObjectKey,
					replaced,
				)
			: null,
		source: files.source
			? await storeFile(
					backend,
					files.source,
					product.sourceObjectKey,
					replaced,
				)
			: null,
	});
	return options.publish && update.publishable
		? {
				...update,
				product: { ...update.product, status: PRODUCT_STATUS.PUBLISHED },
			}
		: update;
};

const run = async (): Promise<void> => {
	const args = A.sliceToEnd(process.argv, FIRST_ARGUMENT);
	if (A.includes(args, FILES_FLAG.HELP)) {
		console.log(FILES_MESSAGE.USAGE);
		return;
	}
	const options = parseOptions(args);
	console.log(FILES_MESSAGE.TEMPLATES_REPO(options.templatesRepo));
	const backend = await openBackend(options.target);
	try {
		await seedMissingTemplates(backend);
		const products = A.map(await backend.query(PRODUCTS_SQL), (row: unknown) =>
			productRowSchema.parse(row),
		);
		const replaced: string[] = [];
		const rows: TReportRow[] = [];
		const statements: string[] = [];
		const now = Date.now();
		for (const product of products) {
			const update = await updateProduct(backend, product, options, replaced);
			if (productChanged(product, update.product)) {
				statements.push(productUpdateSql(update.product, now));
			}
			rows.push({ before: product, update });
		}
		if (!A.isEmpty(statements)) {
			await backend.execute(A.join(statements, "\n"));
		}
		console.log(FILES_MESSAGE.UPDATED(A.length(statements)));
		for (const key of replaced) {
			await backend.deleteObject(key);
			console.log(FILES_MESSAGE.REMOVED(key));
		}
		printTable(rows, options.publish);
	} finally {
		backend.close();
	}
};

run().catch((error: unknown): void => {
	console.error(FILES_MESSAGE.FAILED(errorText(error)));
	process.exitCode = EXIT_FAILURE;
});
