import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { chromium, expect } from "@playwright/test";

const base = process.env.BASE_URL || "http://localhost:3000";
const browser = await chromium.launch({ channel: "msedge", headless: true });
const output = ".artifacts";
await fs.mkdir(output, { recursive: true });
const errors = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.on("pageerror", (error) => errors.push(error.message));
const marketplaceProductRoutes = async () => {
	const catalog = await fetch(`${base}/marketplace/catalog`).catch(() => null);
	if (!catalog?.ok) return [];
	const product = (await catalog.text()).match(
		/href="(\/marketplace\/products\/[^"?#]+)"/,
	);
	return product ? [product[1]] : [];
};
const routes = [
	"/",
	"/services",
	"/services/web-apps",
	"/services/ai-solutions",
	"/services/dedicated-development-team",
	"/industries/retail",
	"/about",
	"/work",
	"/work/football-coach-ai",
	"/work/finly-personal-finance-split-bill-app",
	"/work/last-mile-delivery-fleet-optimization",
	"/work/ai-customer-service-platform",
	"/work/retail-cctv-ai",
	"/work/weaveward-company-website",
	"/work/it-skill-meter-ai-interview-practice",
	"/contact",
	"/blog",
	"/blog/what-is-digital-transformation-smes",
	"/privacy",
	"/terms",
	"/marketplace",
	"/marketplace/catalog",
	"/marketplace/licenses",
	...(await marketplaceProductRoutes()),
];
try {
	for (const width of [1440, 360]) {
		await page.setViewportSize({ width, height: 1000 });
		for (const route of routes) {
			const response = await page.goto(`${base}${route}`, {
				waitUntil: "load",
			});
			await page.locator("h1").waitFor();
			assert.equal(response.status(), 200, `${width}px ${route} failed`);
			assert.equal(
				await page.locator("h1").count(),
				1,
				`${route} needs one h1`,
			);
			assert.equal(
				await page.locator('[class~="undefined"]').count(),
				0,
				`${route} has missing style exports`,
			);
			const overflow = await page.evaluate(
				() => document.documentElement.scrollWidth > window.innerWidth,
			);
			assert.equal(overflow, false, `${width}px ${route} overflows`);
			if (
				[
					"/",
					"/services/dedicated-development-team",
					"/contact",
					"/work",
					"/work/football-coach-ai",
					"/work/finly-personal-finance-split-bill-app",
					"/work/last-mile-delivery-fleet-optimization",
				].includes(route)
			)
				await page.screenshot({
					path: `${output}/${route === "/" ? "home" : route.replaceAll("/", "-").slice(1)}-${width}.png`,
					fullPage: true,
				});
		}
	}
	await page.goto(base, { waitUntil: "load" });
	await page.getByRole("button", { name: "Open navigation" }).click();
	await page
		.locator("#site-navigation")
		.getByRole("link", { name: "Services", exact: true })
		.click();
	await page.waitForURL("**/services");
	assert.equal(
		await page
			.getByRole("button", { name: "Open navigation" })
			.getAttribute("aria-expanded"),
		"false",
	);
	await page.goto(`${base}/work`, { waitUntil: "load" });
	await page.getByRole("button", { name: "Mobile apps", exact: true }).click();
	assert.equal(
		await page
			.getByRole("button", { name: "Mobile apps", exact: true })
			.getAttribute("aria-pressed"),
		"true",
	);
	assert.ok(await page.getByText(/Showing \d+ of \d+ projects/).isVisible());
	await page.goto(`${base}/blog`, { waitUntil: "load" });
	await expect(async () => {
		const search = page.getByRole("searchbox");
		await search.fill("");
		await search.fill("zzzz-no-matching-topic");
		await expect(
			page.getByRole("heading", { name: "No matching articles yet." }),
		).toBeVisible({ timeout: 1000 });
	}).toPass({ timeout: 30000 });
	await page.getByRole("button", { name: "Explore all articles" }).click();
	assert.ok((await page.getByRole("searchbox").inputValue()) === "");
	await page.goto(`${base}/contact?service=web-apps`, { waitUntil: "load" });
	await expect(page.getByLabel("What do you need?")).toHaveValue("web-apps");
	await page.goto(`${base}/contact?service=dedicated-development-team`, {
		waitUntil: "load",
	});
	await expect(page.getByLabel("What do you need?")).toHaveValue(
		"dedicated-development-team",
	);
	for (const slug of [
		"football-coach-ai",
		"finly-personal-finance-split-bill-app",
		"last-mile-delivery-fleet-optimization",
	]) {
		await page.goto(`${base}/work/${slug}`, { waitUntil: "load" });
		const manifest = JSON.parse(
			await fs.readFile("src/content/generated.json", "utf8"),
		);
		const cover = manifest.work.find((item) => item.data.slug === slug).data
			.cover;
		await expect(page.locator("figure img").first()).toHaveAttribute(
			"src",
			cover,
		);
		assert.equal(
			await page
				.getByText("Conceptual workflow illustration", { exact: true })
				.count(),
			0,
		);
		assert.ok(
			await page
				.getByRole("link", { name: "View larger", exact: true })
				.isVisible(),
		);
		assert.equal((await page.request.get(`${base}${cover}`)).status(), 200);
	}
	for (const route of [
		"/services/web-apps",
		"/industries/retail",
		"/blog/what-is-digital-transformation-smes",
	]) {
		await page.goto(`${base}${route}`, { waitUntil: "load" });
		const sharingImage = route.startsWith("/blog/")
			? "/editorial/digital-transformation.png"
			: "/brand/social.png";
		assert.ok(
			(
				await page
					.locator('meta[property="og:image"]')
					.first()
					.getAttribute("content")
			).endsWith(sharingImage),
			`${route} needs its sharing image`,
		);
		assert.equal(
			await page
				.locator('meta[property="og:site_name"]')
				.getAttribute("content"),
			"Weaveward",
		);
	}
	await page.goto(`${base}/blog?search=software`, { waitUntil: "load" });
	assert.match(
		await page.locator('meta[name="robots"]').getAttribute("content"),
		/noindex/,
	);
	for (const route of [
		"/services/unknown-service",
		"/industries/unknown-industry",
		"/work/unknown-project",
		"/blog/unknown-article",
	]) {
		const unknown = await page.goto(`${base}${route}`, { waitUntil: "load" });
		assert.equal(unknown.status(), 404, `${route} should return HTTP404`);
	}
	const sitemap = await page.request.get(`${base}/sitemap.xml`);
	assert.equal(sitemap.status(), 200);
	assert.ok((await sitemap.text()).includes("/services/web-apps"));
	assert.ok(
		(await sitemap.text()).includes("/blog/category/ai"),
		"Sitemap should list the category hubs",
	);
	assert.ok(
		(await sitemap.text()).includes("/marketplace/licenses"),
		"Sitemap should list the marketplace pages",
	);
	const categoryQuery = await page.request.get(`${base}/blog?category=ai`, {
		maxRedirects: 0,
	});
	assert.equal(categoryQuery.status(), 308);
	assert.equal(categoryQuery.headers().location, "/blog/category/ai");
	for (const path of ["/robots.txt", "/llms.txt", "/blog/rss.xml"])
		assert.equal((await page.request.get(`${base}${path}`)).status(), 200);
	assert.deepEqual(errors, [], "Browser runtime errors");
	console.log(
		`Browser smoke passed: ${routes.length} routes at desktop and 360px, mobile navigation, portfolio filter, articles search, service prefill, sharing metadata, noindex search, four 404 routes, category hubs, SEO endpoints.`,
	);
} finally {
	await browser.close();
}
