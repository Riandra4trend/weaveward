import { describe, expect, it } from "vitest";
import { discoveryLinks } from "./discovery-links";

const BASE = "https://riandra4trend.github.io/weaveward-showcase/demo";

describe("discoveryLinks", (): void => {
	it("keeps every valid https link", (): void => {
		expect(
			discoveryLinks({
				llmsTxt: `${BASE}/llms.txt`,
				llmsFullTxt: `${BASE}/llms-full.txt`,
				sitemap: `${BASE}/sitemap.xml`,
				robots: `${BASE}/robots.txt`,
			}),
		).toEqual({
			llmsTxt: `${BASE}/llms.txt`,
			llmsFullTxt: `${BASE}/llms-full.txt`,
			sitemap: `${BASE}/sitemap.xml`,
			robots: `${BASE}/robots.txt`,
		});
	});

	it("drops invalid, non-https and unknown links", (): void => {
		const links = discoveryLinks({
			llmsTxt: `${BASE}/llms.txt`,
			llmsFullTxt: "http://example.com/llms-full.txt",
			sitemap: "/sitemap.xml",
			robots: 7,
			humans: `${BASE}/humans.txt`,
		});
		expect(links).toEqual({ llmsTxt: `${BASE}/llms.txt` });
		expect(links).not.toHaveProperty("llmsFullTxt");
		expect(links).not.toHaveProperty("humans");
	});

	it("returns nothing when no link survives", (): void => {
		expect(discoveryLinks({ sitemap: "ftp://example.com" })).toBeUndefined();
		expect(discoveryLinks(undefined)).toBeUndefined();
		expect(discoveryLinks(`${BASE}/llms.txt`)).toBeUndefined();
	});
});
