import { readFile } from "node:fs/promises";
import path from "node:path";
import { A, D } from "@mobily/ts-belt";
import { z } from "zod";
import { PRODUCT_SOURCE } from "../../src/lib/marketplace/constants/product";
import { httpsUrlSchema } from "../../src/lib/marketplace/schema/media";
import {
	DELIVERABLE_KIND,
	deliverableContentType,
	deliverableExtension,
	deliverableKey,
	isProductDeliverableKey,
	type TDeliverableKind,
} from "../../src/lib/marketplace/seed/files";
import type { TFileProductRow } from "../../src/lib/marketplace/seed/files-plan";
import { RENAMED_PRODUCT_SLUG } from "../../src/shared/renamed-slugs";
import { exists, UTF8 } from "./cli.mjs";

export type TPackageFile = {
	path: string;
	contentType: string;
	keyFor: (contentHash: string) => string;
	ownsKey: (key: string) => boolean;
};

export type TPackageFiles = {
	design: TPackageFile | null;
	source: TPackageFile | null;
	exportFigmaUrl: string | null;
};

const PACKAGES_FOLDER = "packages-out";
const EXISTING_FOLDER = "existing";
const FIGMA_FOLDER = "figma-exports";
const METADATA_EXTENSION = ".json";

const figmaMetadataSchema = z.object({
	fileUrl: httpsUrlSchema.optional().catch(undefined),
});

const formerSlugsOf = (productSlug: string): readonly string[] =>
	D.keys(
		D.filter(
			RENAMED_PRODUCT_SLUG,
			(renamed: string): boolean => renamed === productSlug,
		),
	);

const packageFile = async (
	file: string,
	productSlug: string,
	kind: TDeliverableKind,
): Promise<TPackageFile | null> =>
	(await exists(file))
		? {
				path: file,
				contentType: deliverableContentType(kind),
				keyFor: (contentHash: string): string =>
					deliverableKey(productSlug, kind, contentHash),
				ownsKey: (key: string): boolean =>
					A.some(
						[productSlug, ...formerSlugsOf(productSlug)],
						(slug: string): boolean => isProductDeliverableKey(slug, key),
					),
			}
		: null;

const sourceFile = (
	repo: string,
	product: TFileProductRow,
	packageSlug: string,
): Promise<TPackageFile | null> =>
	packageFile(
		path.join(
			repo,
			PACKAGES_FOLDER,
			...(product.source === PRODUCT_SOURCE.EXISTING ? [EXISTING_FOLDER] : []),
			`${packageSlug}.${deliverableExtension(DELIVERABLE_KIND.SOURCE)}`,
		),
		product.slug,
		DELIVERABLE_KIND.SOURCE,
	);

export const packageFiles = async (
	repo: string,
	product: TFileProductRow,
	packageSlug: string | null,
): Promise<TPackageFiles> => {
	if (packageSlug === null) {
		return { design: null, source: null, exportFigmaUrl: null };
	}
	const figmaBase = path.join(repo, FIGMA_FOLDER, packageSlug);
	const metadataFile = `${figmaBase}${METADATA_EXTENSION}`;
	const exported = await exists(metadataFile);
	return {
		source: await sourceFile(repo, product, packageSlug),
		design: exported
			? await packageFile(
					`${figmaBase}.${deliverableExtension(DELIVERABLE_KIND.DESIGN)}`,
					product.slug,
					DELIVERABLE_KIND.DESIGN,
				)
			: null,
		exportFigmaUrl: exported
			? (figmaMetadataSchema.parse(
					JSON.parse(await readFile(metadataFile, UTF8)),
				).fileUrl ?? null)
			: null,
	};
};
