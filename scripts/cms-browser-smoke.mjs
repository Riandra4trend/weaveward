import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const base = process.env.BASE_URL || "http://localhost:3000";
assert.ok(
	["localhost", "127.0.0.1"].includes(new URL(base).hostname),
	"CMS fixtures are restricted to a local server.",
);
const credentialPath =
	process.env.CMS_CREDENTIAL_FILE || ".data/admin-credentials.txt";
const password = (await fs.readFile(credentialPath, "utf8")).match(
	/^Password: (.+)$/m,
)?.[1];
assert.ok(password, "Owner credentials are not available for this local test.");
const output = process.env.CMS_QA_OUTPUT || ".artifacts/cms-browser";
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });
const context = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
	...(process.env.CMS_QA_SESSION
		? { storageState: process.env.CMS_QA_SESSION }
		: {}),
});
const anonymous = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
});
const page = await context.newPage();
const reader = await anonymous.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const title = `CMS verification guide ${Date.now()}`;
const description =
	"A synthetic local verification guide for the Weaveward editor, checking draft privacy, thumbnail upload, publishing, search metadata and editing.";
const body =
	"## Draft roundtrip\n\nThis is a synthetic local browser fixture, removed after verification. It checks the editor, safe preview and immediate article publication.\n\n## A practical next step\n\nExplore [web application services](/services/web-apps) and [the existing digital transformation guide](/blog/what-is-digital-transformation-smes).";
let id;
let slug;
let mediaUrl;
const audit = async (label, widths = [1440, 360]) => {
	for (const width of widths) {
		await page.setViewportSize({ width, height: 1000 });
		assert.equal(
			await page.evaluate(
				() => document.documentElement.scrollWidth > innerWidth,
			),
			false,
			`${label} ${width}px overflow`,
		);
		const accessibility = await new AxeBuilder({ page })
			.withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
			.analyze();
		assert.deepEqual(
			accessibility.violations.map((v) => ({
				id: v.id,
				nodes: v.nodes.map((n) => n.target),
			})),
			[],
			`${label} accessibility`,
		);
		await page.screenshot({
			path: `${output}/${label}-${width}.png`,
			fullPage: true,
		});
	}
	await page.setViewportSize({ width: 1440, height: 1000 });
};
try {
	const unauthorized = await reader.request.get(`${base}/api/admin/articles`);
	assert.equal(unauthorized.status(), 401);
	const rejection = await unauthorized.json();
	assert.equal(rejection.error.code, "UNAUTHORIZED");
	assert.equal(
		rejection.error.reference,
		unauthorized.headers()["x-request-id"],
	);
	assert.match(
		unauthorized.headers()["cache-control"] || "",
		/private, no-store/,
	);
	await reader.goto(`${base}/admin`, { waitUntil: "load" });
	await expect(reader).toHaveURL(/\/admin\/login$/);
	await expect(reader.locator('meta[name="robots"]')).toHaveAttribute(
		"content",
		/noindex/,
	);
	await page.goto(`${base}/admin`, { waitUntil: "load" });
	if (!process.env.CMS_QA_SESSION) {
		await expect(page).toHaveURL(/\/admin\/login$/);
		await expect(page.getByLabel("Admin password")).toBeEnabled();
		await audit("login");
		await page.getByLabel("Admin password").fill(password);
		await page.getByRole("button", { name: "Sign in", exact: true }).click();
	}
	await expect(
		page.getByRole("heading", { name: "Good ideas, published." }),
	).toBeVisible();
	const previous = (
		await (await page.request.get(`${base}/api/admin/articles`)).json()
	).articles;
	for (const fixture of previous.filter(
		(item) =>
			/^CMS verification guide \d+$/.test(item.title) &&
			item.bodyMarkdown.startsWith(
				"## Draft roundtrip\n\nThis is a synthetic local browser fixture, removed after verification.",
			),
	)) {
		const cleanup = await page.request.delete(
			`${base}/api/admin/articles/${encodeURIComponent(fixture.id)}`,
			{ headers: { origin: base }, data: { version: fixture.version } },
		);
		assert.equal(
			cleanup.status(),
			200,
			"Previous synthetic fixture cleanup failed.",
		);
	}
	await audit("library");
	await page.getByRole("button", { name: "New article", exact: true }).click();
	await page.getByLabel("Article title", { exact: true }).fill(title);
	slug = await page.getByLabel("URL slug").inputValue();
	await page.getByLabel("Excerpt", { exact: true }).fill(description);
	await page.getByLabel("Article body", { exact: true }).fill(body);
	await page.getByLabel("Category", { exact: true }).fill("CMS Quality");
	await page
		.getByLabel("Tags", { exact: true })
		.fill("cms quality, editorial workflow");
	await page
		.getByLabel("SEO title", { exact: false })
		.fill("CMS synthetic metadata verification");
	await page.getByLabel("Meta description", { exact: false }).fill(description);
	await page
		.locator('input[type="file"]')
		.setInputFiles(path.resolve("public/editorial/web-development.png"));
	await expect(
		page.getByRole("button", { name: "Replace image", exact: true }),
	).toBeVisible();
	await page
		.getByLabel("Alternative text", { exact: true })
		.fill("Synthetic editorial illustration of a web application workspace");
	await page.getByRole("tab", { name: "Preview", exact: true }).click();
	await expect(
		page.getByRole("heading", { name: "Draft roundtrip" }),
	).toBeVisible();
	await expect(
		page.getByRole("link", { name: "web application services" }),
	).toHaveAttribute("href", "/services/web-apps");
	await page.getByRole("tab", { name: "Write", exact: true }).click();
	await page.route("**/api/admin/articles", async (route) => {
		if (route.request().method() === "POST")
			await new Promise((resolve) => setTimeout(resolve, 600));
		await route.continue();
	});
	await page.getByRole("button", { name: "Save draft", exact: true }).click();
	await expect(
		page.getByLabel("Article title", { exact: true }),
	).toBeDisabled();
	await expect(
		page.getByRole("button", { name: "All articles", exact: false }),
	).toBeDisabled();
	await expect(page).toHaveURL(/article=[a-f0-9]{8}-/);
	await page.unroute("**/api/admin/articles");
	id = new URL(page.url()).searchParams.get("article");
	assert.ok(id && id !== "new");
	await expect(
		page.getByRole("button", { name: "Delete article", exact: true }),
	).toBeVisible();
	const draft = await (
		await page.request.get(
			`${base}/api/admin/articles/${encodeURIComponent(id)}`,
		)
	).json();
	mediaUrl = draft.article.thumbnail;
	assert.equal(draft.article.status, "draft");
	assert.equal(draft.article.slug, slug);
	assert.deepEqual(draft.article.tags, ["cms quality", "editorial workflow"]);
	assert.equal(
		(await reader.request.get(`${base}/blog/${slug}`)).status(),
		404,
	);
	assert.equal((await reader.request.get(`${base}${mediaUrl}`)).status(), 404);
	assert.ok(
		!(await (await reader.request.get(`${base}/sitemap.xml`)).text()).includes(
			`/blog/${slug}`,
		),
	);
	await page.reload({ waitUntil: "load" });
	await expect(page.getByLabel("Article title", { exact: true })).toHaveValue(
		title,
	);
	await expect(page.getByLabel("Article body", { exact: true })).toHaveValue(
		body,
	);
	await audit("editor-draft");
	await page
		.getByRole("button", { name: "Publish article", exact: true })
		.click();
	await expect(
		page.getByRole("button", { name: "Save changes", exact: true }),
	).toBeVisible();
	assert.equal(
		(await reader.goto(`${base}/blog/${slug}`, { waitUntil: "load" })).status(),
		200,
	);
	await expect(
		reader.getByRole("heading", { name: title, exact: true }),
	).toBeVisible();
	await expect(reader.locator('meta[name="description"]')).toHaveAttribute(
		"content",
		description,
	);
	assert.ok(
		(await reader.title()).startsWith("CMS synthetic metadata verification"),
	);
	const image = await reader.request.get(`${base}${mediaUrl}`);
	assert.equal(image.status(), 200);
	assert.equal(image.headers()["content-type"], "image/png");
	assert.ok(!/noindex/.test(image.headers()["x-robots-tag"] || ""));
	assert.ok(
		(await (await reader.request.get(`${base}/sitemap.xml`)).text()).includes(
			`/blog/${slug}`,
		),
	);
	assert.ok(
		(await (await reader.request.get(`${base}/blog`)).text()).includes(
			`/blog/${slug}`,
		),
	);
	assert.ok(
		(await (await reader.request.get(`${base}/blog/rss.xml`)).text()).includes(
			`/blog/${slug}`,
		),
	);
	assert.equal(
		(await reader.request.get(`${base}/blog/category/cms-quality`)).status(),
		200,
	);
	assert.equal(
		(await reader.request.get(`${base}/blog/tag/cms-quality`)).status(),
		200,
	);
	const schema = await reader
		.locator('script[type="application/ld+json"]')
		.allTextContents();
	assert.ok(
		schema.some(
			(value) =>
				JSON.parse(value)["@type"] === "BlogPosting" &&
				JSON.parse(value).headline === title,
		),
	);
	await page
		.getByLabel("Article body", { exact: true })
		.fill(
			`${body}\n\n## Saved changes\n\nThe published article can be edited without a rebuild.`,
		);
	await page.getByRole("button", { name: "Save changes", exact: true }).click();
	await expect(
		page.getByText("Published. The article is live on the website.", {
			exact: true,
		}),
	).toBeVisible();
	await reader.reload({ waitUntil: "load" });
	await expect(
		reader.getByRole("heading", { name: "Saved changes" }),
	).toBeVisible();
	await audit("editor-published");
	page.once("dialog", (dialog) => dialog.accept());
	await page
		.getByRole("button", { name: "Move to draft", exact: true })
		.click();
	await expect(
		page.getByRole("button", { name: "Publish article", exact: true }),
	).toBeVisible();
	assert.equal(
		(await reader.request.get(`${base}/blog/${slug}`)).status(),
		404,
	);
	assert.equal((await reader.request.get(`${base}${mediaUrl}`)).status(), 404);
	page.once("dialog", (dialog) => dialog.accept());
	await page
		.getByRole("button", { name: "Delete article", exact: true })
		.click();
	await expect(
		page.getByRole("heading", { name: "Good ideas, published." }),
	).toBeVisible();
	assert.equal(
		(
			await page.request.get(
				`${base}/api/admin/articles/${encodeURIComponent(id)}`,
			)
		).status(),
		404,
	);
	id = undefined;
	await page
		.getByRole("button", { name: "Sign out", exact: false })
		.first()
		.click();
	await expect(page).toHaveURL(/\/admin\/login$/);
	assert.equal(
		(await page.request.get(`${base}/api/admin/articles`)).status(),
		401,
	);
	assert.deepEqual(errors, []);
	console.log(
		"CMS browser passed: owner login, responsive/Axe login/library/editor, real upload, draft privacy, reload persistence, safe preview, immediate publish/edit, SEO metadata/sitemap/feed, unpublish/delete and logout.",
	);
} finally {
	if (id) {
		const response = await page.request.get(
			`${base}/api/admin/articles/${encodeURIComponent(id)}`,
		);
		if (response.ok()) {
			const current = (await response.json()).article;
			if (current.title === title)
				await page.request.delete(
					`${base}/api/admin/articles/${encodeURIComponent(id)}`,
					{ headers: { origin: base }, data: { version: current.version } },
				);
		}
	}
	await browser.close();
}
