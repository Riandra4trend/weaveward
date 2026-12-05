import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { covers } from "./previews/covers.mjs";
import {
	BROWSER_SCREEN,
	COVER_HEIGHT,
	COVER_WIDTH,
	coverDocument,
	PHONE_SCREEN,
} from "./previews/frame.mjs";

// Builds each project's 4:3 cover, public/work/<slug>/interface-preview.png,
// around a product screen: a reviewed capture already published in the
// project's public folder, or a designed screen in scripts/previews/screens/
// rendered offline with the bundled fonts. Inputs are reviewed portfolio assets
// only; never point this at application uploads, private data or runtime
// directories.
//
// Usage: node scripts/generate-project-previews.mjs [--only slug-a,slug-b]
// Without --only every cover is rewritten; with it, only the named slugs are.

const root = fileURLToPath(new URL("../", import.meta.url));
const previews = path.join(root, "scripts", "previews");
const DASH_GLYPH = /[\u2013\u2014]/u;
const LOCAL_URL = /^(?:file|data):/u;

// --only a,b (or --only=a,b) renders just those slugs, leaving the rest untouched.
const onlyFlag = process.argv.findIndex(
	(arg) => arg === "--only" || arg.startsWith("--only="),
);
const only =
	onlyFlag === -1
		? undefined
		: new Set(
				(
					process.argv[onlyFlag].split("=")[1] ??
					process.argv[onlyFlag + 1] ??
					""
				)
					.split(",")
					.map((slug) => slug.trim())
					.filter(Boolean),
			);
const unknown = [...(only ?? [])].filter(
	(slug) => !covers.some((cover) => cover.slug === slug),
);
if (only?.size === 0 || unknown.length > 0) {
	console.error(
		`--only needs known slugs. Unknown: ${unknown.join(", ") || "(none given)"}`,
	);
	process.exit(1);
}

const dataUrl = (type, buffer) =>
	`data:${type};base64,${buffer.toString("base64")}`;

const screenSize = (cover) =>
	cover.layout === "phones" ? PHONE_SCREEN : BROWSER_SCREEN;

// The page colour at a screen's lower left edge fills a phone below a shorter
// capture.
async function backgroundColour(png) {
	const { height } = await sharp(png).metadata();
	const [r, g, b] = await sharp(png)
		.flatten({ background: "#ffffff" })
		.extract({ left: 2, top: height - 3, width: 1, height: 1 })
		.raw()
		.toBuffer();
	return `rgb(${r} ${g} ${b})`;
}

async function renderDesignedScreen(page, file, size) {
	const relative = path.relative(root, file);
	if (DASH_GLYPH.test(await readFile(file, "utf8"))) {
		throw new Error(`${relative} contains a dash glyph`);
	}
	const external = [];
	const record = (request) => {
		if (!LOCAL_URL.test(request.url())) external.push(request.url());
	};
	page.on("request", record);
	await page.setViewportSize(size);
	await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
	await page.evaluate(() => document.fonts.ready);
	page.off("request", record);
	const failedFonts = await page.evaluate(() =>
		[...document.fonts]
			.filter((face) => face.status === "error")
			.map((face) => face.family),
	);
	if (external.length > 0) {
		throw new Error(`${relative} requests ${external.join(", ")}`);
	}
	if (failedFonts.length > 0) {
		throw new Error(`${relative} could not load ${failedFonts.join(", ")}`);
	}
	return page.screenshot({ type: "png" });
}

async function publishedScreen(cover, image, size) {
	const file = path.join(root, "public", "work", cover.slug, image);
	const { width, height } = await sharp(file).metadata();
	const scaledHeight = Math.round((height * size.width) / width);
	if (scaledHeight > size.height) {
		throw new Error(`${cover.slug}/${image} is taller than its frame`);
	}
	return width === size.width
		? readFile(file)
		: sharp(file).resize({ width: size.width }).png().toBuffer();
}

async function screenFor(page, cover, screen) {
	const size = screenSize(cover);
	const png = screen.html
		? await renderDesignedScreen(
				page,
				path.join(previews, "screens", screen.html),
				size,
			)
		: await publishedScreen(cover, screen.image, size);
	const { height } = await sharp(png).metadata();
	return {
		src: dataUrl("image/png", png),
		width: size.width,
		height,
		fill: await backgroundColour(png),
	};
}

const font = dataUrl(
	"font/woff2",
	await readFile(path.join(previews, "fonts", "inter-latin-wght-normal.woff2")),
);
const selected = covers.filter((cover) => !only || only.has(cover.slug));
const browser = await chromium.launch({ headless: true });
try {
	const page = await browser.newPage({ deviceScaleFactor: 1 });
	for (const cover of selected) {
		const screens = [];
		for (const screen of cover.screens) {
			screens.push(await screenFor(page, cover, screen));
		}
		await page.setViewportSize({ width: COVER_WIDTH, height: COVER_HEIGHT });
		await page.setContent(coverDocument(cover, screens, font), {
			waitUntil: "load",
		});
		await page.evaluate(() => document.fonts.ready);
		const target = path.join(
			root,
			"public",
			"work",
			cover.slug,
			"interface-preview.png",
		);
		const { size } = await sharp(await page.screenshot({ type: "png" }))
			.png({ palette: true, quality: 92, effort: 10, compressionLevel: 9 })
			.toFile(target);
		console.log(`${cover.slug}: ${Math.round(size / 1024)} KB`);
	}
} finally {
	await browser.close();
}
console.log(`Generated ${selected.length} project covers.`);
