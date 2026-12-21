import { HTML_LIMITED_BOTS } from "@/shared/crawlers";
import { INDEXNOW, indexNowKeyPath } from "@/shared/indexnow";
import { markdownPath } from "@/shared/routes";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { contentSecurityPolicy } from "../http/security-headers";
import { pageAlternates, siteAlternateTypes } from "./alternates";
import { siteDateTime } from "./date";
import { siteVerification } from "./verification";

describe("pageAlternates", (): void => {
	it("advertises RSS first, then the JSON Feed, llms.txt and the Markdown twin", (): void => {
		const alternates = pageAlternates("/services/web-apps");
		expect(alternates.canonical).toBe("/services/web-apps");
		expect(Object.keys(alternates.types ?? {})).toEqual([
			"application/rss+xml",
			"application/feed+json",
			"text/plain",
			"text/markdown",
		]);
		expect(alternates.types?.["text/markdown"]).toBe("/services/web-apps.md");
		expect(siteAlternateTypes()["application/rss+xml"]).toEqual([
			{ url: "/blog/rss.xml", title: "Weaveward Articles" },
		]);
	});

	it("names the home page twin index.md", (): void => {
		expect(markdownPath("/")).toBe("/index.md");
		expect(markdownPath("/blog")).toBe("/blog.md");
	});
});

describe("siteVerification", (): void => {
	it("renders only the tokens that are set", (): void => {
		expect(siteVerification("", " ")).toBeUndefined();
		expect(siteVerification("g-token", "")).toEqual({ google: "g-token" });
		expect(siteVerification("", "b-token")).toEqual({
			other: { "msvalidate.01": "b-token" },
		});
	});
});

describe("siteDateTime", (): void => {
	it("writes a day as midnight in Jakarta", (): void => {
		expect(siteDateTime("2026-10-12")).toBe("2026-10-12T00:00:00+07:00");
		expect(siteDateTime("")).toBeUndefined();
	});
});

describe("HTML_LIMITED_BOTS", (): void => {
	it.each([
		"Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)",
		"Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
		"Mozilla/5.0 (compatible; PerplexityBot/1.0)",
		"Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
		"Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
		"Mozilla/5.0 (compatible; MistralAI-User/1.0)",
		"facebookexternalhit/1.1",
	])("gives %s blocking metadata", (agent: string): void => {
		expect(HTML_LIMITED_BOTS.test(agent)).toBe(true);
	});

	it("leaves ordinary browsers on streaming metadata", (): void => {
		expect(
			HTML_LIMITED_BOTS.test(
				"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/141.0 Safari/537.36",
			),
		).toBe(false);
	});
});

describe("IndexNow key", (): void => {
	it("is a 32 character hex key served as a text file holding only the key", async (): Promise<void> => {
		expect(INDEXNOW.KEY).toMatch(/^[a-f0-9]{32}$/);
		const file = await readFile(
			join(process.cwd(), "public", indexNowKeyPath()),
			"utf8",
		);
		expect(file).toBe(INDEXNOW.KEY);
	});
});

describe("contentSecurityPolicy", (): void => {
	it("keeps the production policy unchanged", (): void => {
		expect(contentSecurityPolicy(true)).toBe(
			"default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://app.midtrans.com https://app.sandbox.midtrans.com https://api.midtrans.com https://api.sandbox.midtrans.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://app.midtrans.com https://app.sandbox.midtrans.com https://api.midtrans.com https://api.sandbox.midtrans.com; font-src 'self'; connect-src 'self' https://challenges.cloudflare.com https://app.midtrans.com https://app.sandbox.midtrans.com https://api.midtrans.com https://api.sandbox.midtrans.com; frame-src https://challenges.cloudflare.com https://app.midtrans.com https://app.sandbox.midtrans.com https://api.midtrans.com https://api.sandbox.midtrans.com; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
		);
		expect(contentSecurityPolicy(false)).toContain(
			"https://api.sandbox.midtrans.com 'unsafe-eval';",
		);
	});
});
