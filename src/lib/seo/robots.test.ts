import { absoluteUrl } from "@/content/site";
import { NAMED_CRAWLERS } from "@/shared/crawlers";
import { A } from "@mobily/ts-belt";
import { resolveRobots } from "next/dist/build/webpack/loaders/metadata/resolve-route-data";
import { describe, expect, it } from "vitest";
import { robotsFile, type TRobotsRule } from "./robots";

const DISALLOW = [
	"/admin",
	"/api/",
	"/contact/thank-you",
	"/health",
	"/marketplace/cart",
	"/marketplace/checkout",
	"/marketplace/orders",
	"/marketplace/account",
	"/api/marketplace",
];

const rulesOf = (): readonly TRobotsRule[] => {
	const rules = robotsFile().rules;
	return Array.isArray(rules) ? rules : [];
};

describe("robotsFile", (): void => {
	it("keeps a catch-all group and adds one group per named crawler", (): void => {
		const agents = A.map(
			rulesOf(),
			(rule: TRobotsRule): unknown => rule.userAgent,
		);
		expect(agents).toEqual(["*", ...NAMED_CRAWLERS]);
		expect(NAMED_CRAWLERS).toEqual([
			"Googlebot",
			"Bingbot",
			"Applebot",
			"Applebot-Extended",
			"Google-Extended",
			"GPTBot",
			"OAI-SearchBot",
			"ChatGPT-User",
			"ClaudeBot",
			"Claude-SearchBot",
			"Claude-User",
			"PerplexityBot",
			"Perplexity-User",
			"Amazonbot",
			"DuckAssistBot",
			"meta-externalagent",
			"MistralAI-User",
			"CCBot",
		]);
	});

	it("repeats every allow, disallow and content signal line in each group", (): void => {
		A.forEach(rulesOf(), (rule: TRobotsRule): void => {
			expect(rule.allow).toEqual(["/", "/api/cms-media/"]);
			expect(rule.disallow).toEqual(DISALLOW);
			expect(rule.other).toEqual({
				"Content-Signal": "search=yes, ai-input=yes, ai-train=yes",
			});
		});
	});

	it("renders the groups and both sitemaps as robots.txt", (): void => {
		const text = resolveRobots(robotsFile());
		expect(text).toContain(
			"User-Agent: GPTBot\nAllow: /\nAllow: /api/cms-media/\nDisallow: /admin\nDisallow: /api/\nDisallow: /contact/thank-you\nDisallow: /health\nDisallow: /marketplace/cart\nDisallow: /marketplace/checkout\nDisallow: /marketplace/orders\nDisallow: /marketplace/account\nDisallow: /api/marketplace\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\n",
		);
		expect(text.match(/^User-Agent: /gm)).toHaveLength(19);
		expect(text).toContain(`Sitemap: ${absoluteUrl("/sitemap.xml")}\n`);
		expect(text).toContain(`Sitemap: ${absoluteUrl("/blog/rss.xml")}\n`);
	});
});
