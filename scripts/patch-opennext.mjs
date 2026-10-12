/**
 * Temporary upstream fix for Next.js 16.4 + OpenNext Cloudflare 1.20.10.
 * https://github.com/opennextjs/opennextjs-cloudflare/pull/1356
 * Inline the actual preview-props manifest, including its draft-mode keys.
 * Never fabricate a manifest or replace it with an empty object.
 */
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const adapterRoot = path.resolve(
	path.dirname(require.resolve("@opennextjs/cloudflare")),
	"../..",
);
const adapter = JSON.parse(
	await readFile(path.join(adapterRoot, "package.json"), "utf8"),
);
const next = JSON.parse(
	await readFile(require.resolve("next/package.json"), "utf8"),
);
const checkOnly = process.argv.slice(2).includes("--check");

if (process.argv.slice(2).some((argument) => argument !== "--check")) {
	throw new Error("Usage: node scripts/patch-opennext.mjs [--check]");
}
if (adapter.name !== "@opennextjs/cloudflare") {
	throw new Error(
		"Unexpected OpenNext package location; no files were changed.",
	);
}
if (!/^16\.4\.\d+(?:[-+].*)?$/.test(next.version)) {
	throw new Error(
		`This compatibility patch was verified for Next.js 16.4.x; found ${next.version}. Review upstream support before continuing.`,
	);
}

const filename = path.join(
	adapterRoot,
	"dist",
	"cli",
	"build",
	"patches",
	"plugins",
	"load-manifest.js",
);
const source = await readFile(filename, "utf8");
const original =
	'const manifests = await glob(join(dotNextDir, "**/{*-manifest,required-server-files,prefetch-hints}.json"), {';
const patched =
	'const manifests = await glob(join(dotNextDir, "**/{*-manifest,required-server-files,prefetch-hints,preview-props}.json"), {';
const count = (value) => source.split(value).length - 1;

if (count(patched) === 1 && count(original) === 0) {
	console.log(
		`OpenNext ${adapter.version} already inlines preview-props.json; no change needed.`,
	);
} else {
	if (adapter.version !== "1.20.10") {
		throw new Error(
			`Refusing to modify unverified OpenNext ${adapter.version}. Check upstream PR #1356 and review this patch.`,
		);
	}
	if (
		!source.includes("async function getLoadManifestRule(buildOpts)") ||
		count(original) !== 1 ||
		count(patched) !== 0
	) {
		throw new Error(
			"OpenNext load-manifest source differs from the verified patch target; no files were changed.",
		);
	}
	if (checkOnly) {
		throw new Error(
			"OpenNext preview-props fix has not been applied. Run node scripts/patch-opennext.mjs before the Cloudflare build.",
		);
	}
	await writeFile(filename, source.replace(original, patched), "utf8");
	console.log(
		`Applied upstream preview-props manifest fix to OpenNext ${adapter.version} for Next.js ${next.version}.`,
	);
}
