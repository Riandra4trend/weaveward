/** Run: node --conditions=react-server --import tsx scripts/audit-content-links.mts */
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import type { Root, Link, Image } from "mdast";
import { getArticles, getCaseStudies } from "../src/lib/content";
import { SERVICE_SLUGS, INDUSTRY_SLUGS } from "../src/content/types";
import { site } from "../src/content/site";

type Problem = { source: string; target: string; reason: string };
const root = process.cwd();
const [articles, studies] = await Promise.all([
	getArticles(),
	getCaseStudies(),
]);
const articleSlugs = new Set(articles.map((item) => item.slug));
const workSlugs = new Set(studies.map((item) => item.slug));
const categories = new Set(articles.map((item) => item.categorySlug));
const tags = new Set(
	articles.flatMap((item) =>
		item.tags.map((tag) =>
			tag
				.toLowerCase()
				.replace(/[^a-z0-9]+/g, "-")
				.replace(/^-|-$/g, ""),
		),
	),
);
const staticPaths = new Set<string>();
const sourceProblems: Problem[] = [];
const renderedProblems: Problem[] = [];
const invalidMetadata: Problem[] = [];
const sourceArticleFallbacks: Problem[] = [];
const bodies = new Map<string, string>([
	...articles.map((item) => [`/blog/${item.slug}`, item.html] as const),
	...studies.map((item) => [`/work/${item.slug}`, item.html] as const),
]);
let sourceLinks = 0;
let renderedLinks = 0;

async function walk(directory: string): Promise<string[]> {
	const entries = await readdir(directory, { withFileTypes: true });
	const nested = await Promise.all(
		entries.map((entry) =>
			entry.isDirectory()
				? walk(path.join(directory, entry.name))
				: Promise.resolve([path.join(directory, entry.name)]),
		),
	);
	return nested.flat();
}

for (const filename of await walk(path.join(root, "src", "app"))) {
	if (!filename.endsWith(`${path.sep}page.tsx`)) continue;
	const route = path
		.relative(path.join(root, "src", "app"), path.dirname(filename))
		.split(path.sep)
		.filter((segment) => !segment.startsWith("("));
	if (route.some((segment) => segment.includes("["))) continue;
	staticPaths.add(`/${route.filter(Boolean).join("/")}`);
}

function localUrl(href: string, currentPath: string): URL | undefined {
	if (/^(mailto:|tel:|data:|javascript:)/i.test(href)) return undefined;
	try {
		const url = new URL(
			href.replace(/&amp;/g, "&"),
			`${site.url}${currentPath}`,
		);
		return url.origin === new URL(site.url).origin ? url : undefined;
	} catch {
		return undefined;
	}
}

async function targetProblem(url: URL): Promise<string | undefined> {
	const pathname = decodeURIComponent(url.pathname).replace(/\/$/, "") || "/";
	const parts = pathname.split("/").filter(Boolean);
	let exists = staticPaths.has(pathname);
	if (parts.length === 2 && parts[0] === "services")
		exists = SERVICE_SLUGS.includes(parts[1] as (typeof SERVICE_SLUGS)[number]);
	if (parts.length === 2 && parts[0] === "industries")
		exists = INDUSTRY_SLUGS.includes(
			parts[1] as (typeof INDUSTRY_SLUGS)[number],
		);
	if (parts.length === 2 && parts[0] === "work")
		exists = workSlugs.has(parts[1]);
	if (parts.length === 2 && parts[0] === "blog")
		exists = articleSlugs.has(parts[1]);
	if (parts.length === 3 && parts[0] === "blog" && parts[1] === "category")
		exists = categories.has(parts[2]);
	if (parts.length === 3 && parts[0] === "blog" && parts[1] === "tag")
		exists = tags.has(parts[2]);
	if (!exists && !pathname.includes("..")) {
		try {
			await access(path.join(root, "public", pathname));
			exists = true;
		} catch {
			/* Not a public file. */
		}
	}
	if (!exists) return "No existing public page, valid dynamic slug, or asset";
	if (url.hash && bodies.has(pathname)) {
		const anchor = decodeURIComponent(url.hash.slice(1));
		const ids = [...bodies.get(pathname)!.matchAll(/\bid="([^"]+)"/g)].map(
			(match) => match[1],
		);
		if (!ids.includes(anchor)) return `Missing heading anchor: ${anchor}`;
	}
}

function checkSlug(slug: string, filename: string, seen: Set<string>) {
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
		invalidMetadata.push({
			source: filename,
			target: slug,
			reason: "Invalid URL slug",
		});
	if (seen.has(slug))
		invalidMetadata.push({
			source: filename,
			target: slug,
			reason: "Duplicate URL slug",
		});
	seen.add(slug);
}

for (const folder of ["articles", "work"] as const) {
	const seen = new Set<string>();
	for (const filename of await walk(path.join(root, "content", folder))) {
		if (!filename.endsWith(".md")) continue;
		const relative = path.relative(root, filename).replaceAll(path.sep, "/");
		const parsed = matter(await readFile(filename, "utf8"));
		const slug =
			typeof parsed.data.slug === "string"
				? parsed.data.slug
				: path.basename(filename, ".md");
		checkSlug(slug, relative, seen);
		const services =
			folder === "articles"
				? [parsed.data.service]
				: (parsed.data.services ?? []);
		for (const service of services)
			if (!SERVICE_SLUGS.includes(service))
				invalidMetadata.push({
					source: relative,
					target: String(service),
					reason: "Invalid service slug in frontmatter",
				});
		if (
			parsed.data.industrySlug &&
			!INDUSTRY_SLUGS.includes(parsed.data.industrySlug)
		)
			invalidMetadata.push({
				source: relative,
				target: parsed.data.industrySlug,
				reason: "Invalid industry slug in frontmatter",
			});
		const currentPath = `/${folder === "articles" ? "blog" : "work"}/${slug}`;
		const tree = unified()
			.use(remarkParse)
			.use(remarkGfm)
			.parse(parsed.content) as Root;
		const targets: string[] = [];
		visit(tree, (node) => {
			if (node.type === "link" || node.type === "image")
				targets.push((node as Link | Image).url);
		});
		for (const href of targets) {
			const url = localUrl(href, currentPath);
			if (!url) continue;
			sourceLinks++;
			const reason = await targetProblem(url);
			if (reason) {
				const problem = { source: relative, target: href, reason };
				if (
					/^\/blog\/[a-z0-9-]+(?:#.*)?$/.test(href) &&
					!articleSlugs.has(url.pathname.split("/")[2])
				)
					sourceArticleFallbacks.push(problem);
				else sourceProblems.push(problem);
			}
		}
	}
}

for (const [currentPath, html] of bodies) {
	for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
		const url = localUrl(match[1], currentPath);
		if (!url) continue;
		renderedLinks++;
		const reason = await targetProblem(url);
		if (reason)
			renderedProblems.push({ source: currentPath, target: match[1], reason });
	}
}

console.log(
	JSON.stringify(
		{
			inventory: {
				caseStudies: studies.length,
				articles: articles.length,
				staticPages: staticPaths.size,
				sourceLinks,
				renderedLinks,
			},
			invalidMetadata,
			sourceProblems,
			renderedProblems,
			sourceArticleFallbackCount: sourceArticleFallbacks.length,
			sourceArticleFallbackTargets: [
				...new Set(sourceArticleFallbacks.map((item) => item.target)),
			].sort(),
		},
		null,
		2,
	),
);
if (invalidMetadata.length || sourceProblems.length || renderedProblems.length)
	process.exitCode = 1;
