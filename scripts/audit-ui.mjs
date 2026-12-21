import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
import path from "node:path";
const base = process.env.BASE_URL || "http://localhost:3000";
const runContactFixture = process.env.RUN_CONTACT_FIXTURE === "1";
if (runContactFixture) {
	const hostname = new URL(base).hostname;
	assert.ok(
		["localhost", "127.0.0.1", "[::1]"].includes(hostname),
		"Contact fixtures are restricted to a local development server.",
	);
}
const marketplaceProductRoutes = async () => {
	const catalog = await fetch(`${base}/marketplace/catalog`).catch(() => null);
	if (!catalog?.ok) return [];
	const product = (await catalog.text()).match(
		/href="(\/marketplace\/products\/[^"?#]+)"/,
	);
	return product ? [product[1]] : [];
};
const browser = await chromium.launch({ channel: "msedge", headless: true });
const context = await browser.newContext({
	viewport: { width: 1440, height: 1000 },
});
const page = await context.newPage();
let savedReference;
try {
	for (const route of [
		"/",
		"/services/web-apps",
		"/services/dedicated-development-team",
		"/work",
		"/work/football-coach-ai",
		"/work/finly-personal-finance-split-bill-app",
		"/work/last-mile-delivery-fleet-optimization",
		"/contact",
		"/about",
		"/marketplace",
		"/marketplace/catalog",
		"/marketplace/licenses",
		...(await marketplaceProductRoutes()),
	]) {
		await page.goto(`${base}${route}`, { waitUntil: "load" });
		await page.locator("h1").waitFor();
		const results = await new AxeBuilder({ page })
			.withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
			.analyze();
		console.log(
			JSON.stringify({
				route,
				violations: results.violations.map((v) => ({
					id: v.id,
					impact: v.impact,
					nodes: v.nodes.map((n) => n.target),
				})),
			}),
		);
		assert.equal(
			results.violations.length,
			0,
			`Accessibility violations at ${route}`,
		);
	}
	await page.goto(`${base}/contact/thank-you`, { waitUntil: "load" });
	assert.ok(
		await page
			.getByRole("heading", { name: "Have a project in mind?" })
			.isVisible(),
	);
	if (!runContactFixture) {
		console.log(
			"Accessibility and direct receipt-page checks passed. Set RUN_CONTACT_FIXTURE=1 against an unconfigured local Node development server to also test private lead storage.",
		);
	} else {
		await page.goto(`${base}/contact?utm_source=browser-qa`, {
			waitUntil: "load",
		});
		await page.getByLabel("Your name").fill("Browser QA Fixture");
		await page.getByLabel("Email address").fill("browser-qa@example.com");
		await page.getByLabel("WhatsApp number").fill("+6281234567890");
		await page.getByLabel("What do you need?").selectOption("web-apps");
		await page
			.getByLabel("A little about your project")
			.fill(
				"Synthetic QA request to verify that form validation and private storage work together.",
			);
		await page.locator("#consent").check();
		const responsePromise = page.waitForResponse(
			(r) => r.url().endsWith("/api/leads") && r.request().method() === "POST",
		);
		await page.getByRole("button", { name: "Send project enquiry" }).click();
		const response = await responsePromise;
		assert.equal(response.status(), 201);
		const result = await response.json();
		savedReference = result.reference;
		assert.match(savedReference, /^[a-f0-9-]{36}$/);
		await page.waitForURL("**/contact/thank-you");
		await page
			.getByRole("heading", {
				name: "Thank you for starting the conversation.",
			})
			.waitFor();
		const saved = JSON.parse(
			await fs.readFile(
				path.join(".data", "leads", `${savedReference}.json`),
				"utf8",
			),
		);
		assert.equal(saved.name, "Browser QA Fixture");
		assert.equal(saved.utm.utm_source, "browser-qa");
		assert.equal(saved.consent, true);
		console.log(
			"Contact UI submission passed: persisted reference, campaign attribution, receipt page. Synthetic fixture removed after test.",
		);
	}
} finally {
	await browser.close();
	if (savedReference && /^[a-f0-9-]{36}$/.test(savedReference)) {
		const fixture = path.resolve(".data", "leads", `${savedReference}.json`);
		const stored = JSON.parse(await fs.readFile(fixture, "utf8"));
		if (
			stored.name === "Browser QA Fixture" &&
			stored.email === "browser-qa@example.com"
		)
			await fs.unlink(fixture);
	}
}
