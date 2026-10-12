/** Generate build-time content so deployed Workers never need a local filesystem. */
import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const root = process.cwd();

async function files(directory: string): Promise<string[]> {
	const entries = await readdir(directory, { withFileTypes: true });
	const nested = await Promise.all(
		entries.map(async (entry) => {
			const filename = path.join(directory, entry.name);
			if (entry.isDirectory()) return files(filename);
			// Source and asset discovery stays within the checked-in tree.
			return entry.isFile() ? [filename] : [];
		}),
	);
	return nested.flat().sort();
}

async function documents(folder: "work" | "articles") {
	const directory = path.join(root, "content", folder);
	return Promise.all(
		(await files(directory))
			.filter((filename) => filename.endsWith(".md"))
			.map(async (filename) => {
				const parsed = matter(await readFile(filename, "utf8"));
				return {
					filename: path
						.relative(directory, filename)
						.replaceAll(path.sep, "/"),
					data: parsed.data,
					content: parsed.content,
				};
			}),
	);
}

const [work, articles, publicFiles] = await Promise.all([
	documents("work"),
	documents("articles"),
	files(path.join(root, "public")),
]);
const manifest = {
	version: 1,
	work,
	articles,
	assets: publicFiles.map(
		(filename) =>
			`/${path.relative(path.join(root, "public"), filename).replaceAll(path.sep, "/")}`,
	),
};
const destination = path.join(root, "src", "content", "generated.json");
const output = `${JSON.stringify(manifest, null, 2)}\n`;
let previous = "";
try {
	previous = await readFile(destination, "utf8");
} catch {
	/* First generation. */
}
if (previous !== output) {
	await mkdir(path.dirname(destination), { recursive: true });
	const temporary = `${destination}.tmp`;
	await writeFile(temporary, output, "utf8");
	await rename(temporary, destination);
}
console.log(
	`Content ready: ${work.length} project studies, ${articles.length} existing articles, ${manifest.assets.length} local assets.`,
);
