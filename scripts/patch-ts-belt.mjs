import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const VERIFIED_VERSION = "3.13.1";
const MODULES = [
	"Function",
	"Array",
	"Result",
	"Guards",
	"Option",
	"String",
	"Dict",
	"Bool",
	"Number",
];

const require = createRequire(import.meta.url);
const packageRoot = path.dirname(
	require.resolve("@mobily/ts-belt/package.json"),
);
const manifest = JSON.parse(
	await readFile(path.join(packageRoot, "package.json"), "utf8"),
);
const entry = path.join(packageRoot, "dist", "esm", "index.js");
const source = await readFile(entry, "utf8");

const bareImport = (name) => `from "./${name}";`;
const fileImport = (name) => `from "./${name}/index.js";`;
const isPatched = MODULES.every((name) => source.includes(fileImport(name)));
const isPristine = MODULES.every((name) => source.includes(bareImport(name)));

if (isPatched) {
	console.log(
		`ts-belt ${manifest.version} ESM entry already resolves under Node; no change needed.`,
	);
} else if (manifest.version !== VERIFIED_VERSION || !isPristine) {
	throw new Error(
		`Refusing to patch unverified ts-belt ${manifest.version}; review its ESM entry before continuing.`,
	);
} else {
	const patched = MODULES.reduce(
		(text, name) => text.replace(bareImport(name), fileImport(name)),
		source,
	);
	await writeFile(entry, patched, "utf8");
	console.log(
		`Patched ts-belt ${manifest.version} ESM entry so Node can import it.`,
	);
}
