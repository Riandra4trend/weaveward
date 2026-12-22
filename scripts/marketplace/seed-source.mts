import { readFile } from "node:fs/promises";
import path from "node:path";
import { A } from "@mobily/ts-belt";
import {
	templatesManifestSchema,
	type TTemplatesManifest,
} from "../../src/lib/marketplace/schema/templates";
import type { TSeedProduct } from "../../src/lib/marketplace/seed/plan";
import { generatedContentSchema } from "../../src/lib/marketplace/seed/study-source";
import { seedPlan } from "../../src/lib/marketplace/seed/template-plan";
import { exists, ROOT, UTF8 } from "./cli.mjs";
import { SEED_MESSAGE } from "./messages.mjs";

const GENERATED_CONTENT = path.join(ROOT, "src", "content", "generated.json");
const TEMPLATES_MANIFEST = path.join(
	ROOT,
	"src",
	"content",
	"marketplace",
	"templates.json",
);

export const readTemplates = async (): Promise<TTemplatesManifest | null> => {
	if (!(await exists(TEMPLATES_MANIFEST))) {
		console.log(
			SEED_MESSAGE.NO_TEMPLATES(path.relative(ROOT, TEMPLATES_MANIFEST)),
		);
		return null;
	}
	const manifest = templatesManifestSchema.parse(
		JSON.parse(await readFile(TEMPLATES_MANIFEST, UTF8)),
	);
	console.log(SEED_MESSAGE.TEMPLATES(A.length(manifest.templates)));
	return manifest;
};

export const buildSeedPlan = async (
	templates: TTemplatesManifest | null,
): Promise<readonly TSeedProduct[]> =>
	seedPlan(
		generatedContentSchema.parse(
			JSON.parse(await readFile(GENERATED_CONTENT, UTF8)),
		),
		templates,
	);
