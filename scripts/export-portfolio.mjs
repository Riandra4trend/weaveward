import assert from "node:assert/strict";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "docs", "portfolio");
const previews = path.join(root, ".artifacts", "portfolio");
const sourcePath = path.join(output, "portfolio.html");
const standalonePath = path.join(output, "Weaveward-Portfolio.html");
const pdfPath = path.join(output, "Weaveward-Portfolio.pdf");
const publicOutput = path.join(root, "public", "portfolio");
const publicPdfPath = path.join(publicOutput, "Weaveward-Portfolio.pdf");
const mime = {
	".png": "image/png",
	".svg": "image/svg+xml",
	".woff2": "font/woff2",
};

await mkdir(previews, { recursive: true });
let html = await readFile(sourcePath, "utf8");
assert.ok(
	!/[\u2014\u2013]/u.test(html),
	"Portfolio copy contains a dash glyph",
);
const references = [
	...new Set(
		Array.from(
			html.matchAll(/(?:src="|url\(')(\.\.\/\.\.\/[^"')]+)/g),
			(match) => match[1],
		),
	),
];
for (const reference of references) {
	const assetPath = path.resolve(output, reference);
	const relative = path.relative(root, assetPath);
	assert.ok(!relative.startsWith("..") && !path.isAbsolute(relative));
	assert.ok(
		relative.startsWith(`public${path.sep}`) ||
			relative.startsWith(`src${path.sep}app${path.sep}fonts${path.sep}`),
		"Only public assets and the local brand font may be embedded",
	);
	const contentType = mime[path.extname(assetPath)];
	assert.ok(contentType, `Unsupported asset: ${reference}`);
	const data = await readFile(assetPath);
	html = html.replaceAll(
		reference,
		`data:${contentType};base64,${data.toString("base64")}`,
	);
}
await writeFile(standalonePath, html);

const browser = await chromium.launch({
	headless: true,
	executablePath: process.env.PORTFOLIO_BROWSER_PATH || undefined,
});
try {
	const page = await browser.newPage({
		viewport: { width: 1123, height: 794 },
	});
	await page.goto(pathToFileURL(standalonePath).href, { waitUntil: "load" });
	await page.emulateMedia({ media: "print" });
	await page.evaluate(() => document.fonts.ready);
	const audit = await page.evaluate(() => {
		const pages = [...document.querySelectorAll(".page")];
		const describe = (node) => ({
			page: pages.indexOf(node.closest(".page")) + 1,
			element: node.tagName,
			text: node.textContent.trim().slice(0, 100),
		});
		const lineCount = (node) => {
			const range = document.createRange();
			range.selectNodeContents(node);
			const tops = [...range.getClientRects()].map((rect) =>
				Math.round(rect.top),
			);
			return new Set(tops).size;
		};
		return {
			pages: pages.length,
			fontReady: document.fonts.check("16px Jakarta"),
			brokenImages: [...document.images]
				.filter((img) => !img.complete || img.naturalWidth === 0)
				.map((img) => img.alt),
			layoutIssues: pages.flatMap((sheet) => {
				const bounds = sheet.getBoundingClientRect();
				const footer = sheet.querySelector(".foot").getBoundingClientRect();
				return [
					...sheet.querySelectorAll(
						"h1,h2,h3,h4,p,figure,dl,a,.services,.work-grid,.index-grid,.trio-grid,.trio,.stack-row,.tech-grid,.tech-bottom,.process-grid,.engagement,.founder-grid,.founder-projects,.recognition-strip,.contact-grid,.closing-line,.cover-bottom",
					),
				]
					.filter((node) => !node.closest(".foot"))
					.filter((node) => {
						const rect = node.getBoundingClientRect();
						return (
							rect.left < bounds.left ||
							rect.right > bounds.right + 1 ||
							rect.bottom > footer.top - 8
						);
					})
					.map(describe);
			}),
			wrapIssues: [
				...document.querySelectorAll(
					".project-meta span,.index-row h3,.index-row .meta,.stack-row span,.case-link,.foot > span",
				),
			]
				.filter((node) => lineCount(node) > 1)
				.map(describe),
			orphanChips: [...document.querySelectorAll(".stack-row")]
				.filter((row) => {
					const tops = [...row.children].map((chip) =>
						Math.round(chip.getBoundingClientRect().top),
					);
					const lastTop = Math.max(...tops);
					return (
						new Set(tops).size > 1 &&
						tops.filter((top) => top === lastTop).length === 1
					);
				})
				.map(describe),
			links: [...document.querySelectorAll("a[href]")].length,
		};
	});
	await writeFile(
		path.join(previews, "layout-audit.json"),
		JSON.stringify(audit, null, 2),
	);
	console.log(JSON.stringify(audit, null, 2));
	assert.equal(audit.pages, 18);
	assert.ok(audit.fontReady);
	assert.deepEqual(audit.brokenImages, []);
	assert.deepEqual(
		audit.layoutIssues,
		[],
		"Content overlaps a footer or leaves its page",
	);
	assert.deepEqual(
		audit.wrapIssues,
		[],
		"A label, chip or link wraps onto a second line",
	);
	assert.deepEqual(
		audit.orphanChips,
		[],
		"A stack row leaves a single chip on its last line",
	);
	await page.pdf({
		path: pdfPath,
		preferCSSPageSize: true,
		printBackground: true,
		displayHeaderFooter: false,
		tagged: true,
		outline: true,
	});
	const sheets = page.locator(".page");
	for (let index = 0; index < audit.pages; index++) {
		await sheets.nth(index).screenshot({
			path: path.join(
				previews,
				`page-${String(index + 1).padStart(2, "0")}.png`,
			),
		});
	}
	await mkdir(publicOutput, { recursive: true });
	await copyFile(pdfPath, publicPdfPath);
	console.log(`Portfolio exported: ${path.relative(root, pdfPath)}`);
	console.log(`Public PDF copy: ${path.relative(root, publicPdfPath)}`);
	console.log(
		`Editable standalone edition: ${path.relative(root, standalonePath)}`,
	);
} finally {
	await browser.close();
}
