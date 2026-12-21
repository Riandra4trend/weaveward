import type { NextConfig } from "next";
import {
	getRedirectUrl,
	getRewrittenUrl,
	unstable_getResponseFromNextConfig,
} from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";
import { seoHeaders, seoRedirects, seoRewrites } from "./routing";

type TProbe = {
	status: number;
	redirect: string | null;
	rewrite: string | null;
	vary: string | null;
	robots: string | null;
};

const CONFIG: NextConfig = {
	headers: async () => seoHeaders(),
	redirects: async () => seoRedirects(),
	rewrites: async () => seoRewrites(),
};

const probe = async (
	url: string,
	headers: Record<string, string> = {},
): Promise<TProbe> => {
	const response = await unstable_getResponseFromNextConfig({
		url,
		nextConfig: CONFIG,
		headers,
	});
	return {
		status: response.status,
		redirect: getRedirectUrl(response),
		rewrite: getRewrittenUrl(response),
		vary: response.headers.get("vary"),
		robots: response.headers.get("x-robots-tag"),
	};
};

const SITE = "https://weaveward.com";
const MARKDOWN_ACCEPT = { accept: "text/markdown, text/html;q=0.9" };

describe("Markdown twin rewrites", (): void => {
	it.each([
		["/services/web-apps.md", "/md/services/web-apps"],
		["/industries/retail.md", "/md/industries/retail"],
		[
			"/work/finly-personal-finance-split-bill-app.md",
			"/md/work/finly-personal-finance-split-bill-app",
		],
		[
			"/blog/what-is-digital-transformation-smes.md",
			"/md/blog/what-is-digital-transformation-smes",
		],
		["/about.md", "/md/about"],
		["/blog.md", "/md/blog"],
		["/privacy.md", "/md/privacy"],
		["/index.md", "/md/index"],
	])("rewrites %s to %s", async (path: string, twin: string): Promise<void> => {
		expect((await probe(`${SITE}${path}`)).rewrite).toBe(`${SITE}${twin}`);
	});

	it("leaves unknown Markdown paths alone", async (): Promise<void> => {
		expect((await probe(`${SITE}/admin.md`)).rewrite).toBeNull();
		expect((await probe(`${SITE}/blog/rss.xml`)).rewrite).toBeNull();
	});
});

describe("Accept negotiation", (): void => {
	it.each([
		["/", "/md/index"],
		["/services", "/md/services"],
		["/services/web-apps", "/md/services/web-apps"],
		[
			"/blog/what-is-digital-transformation-smes",
			"/md/blog/what-is-digital-transformation-smes",
		],
	])(
		"serves %s as Markdown when asked",
		async (path: string, twin: string): Promise<void> => {
			expect((await probe(`${SITE}${path}`, MARKDOWN_ACCEPT)).rewrite).toBe(
				`${SITE}${twin}`,
			);
		},
	);

	it("keeps HTML for browsers and feeds, and varies on Accept", async (): Promise<void> => {
		const html = await probe(`${SITE}/services/web-apps`, {
			accept: "text/html",
		});
		expect(html.rewrite).toBeNull();
		expect(html.vary).toBe(
			"Accept, rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch",
		);
		expect((await probe(`${SITE}/`)).vary).toMatch(/^Accept, /);
		expect(
			(await probe(`${SITE}/blog/rss.xml`, MARKDOWN_ACCEPT)).rewrite,
		).toBeNull();
	});
});

describe("SEO redirects and headers", (): void => {
	it("sends www and the legacy articles path to their canonical URLs", async (): Promise<void> => {
		const www = await probe("https://www.weaveward.com/about", {
			host: "www.weaveward.com",
		});
		expect(www.status).toBe(308);
		expect(www.redirect).toBe(`${SITE}/about`);
		expect((await probe(`${SITE}/articles`)).redirect).toBe(`${SITE}/blog`);
		expect((await probe(`${SITE}/articles/guide`)).redirect).toBe(
			`${SITE}/blog/guide`,
		);
		expect((await probe(`${SITE}/about`)).redirect).toBeNull();
	});

	it("marks private paths noindex but keeps public CMS images indexable", async (): Promise<void> => {
		expect((await probe(`${SITE}/admin`)).robots).toBe("noindex, nofollow");
		expect((await probe(`${SITE}/admin/login`)).robots).toBe(
			"noindex, nofollow",
		);
		expect((await probe(`${SITE}/api/leads`)).robots).toBe("noindex, nofollow");
		expect((await probe(`${SITE}/health`)).robots).toBe("noindex, nofollow");
		expect((await probe(`${SITE}/contact/thank-you`)).robots).toBe("noindex");
		expect((await probe(`${SITE}/api/cms-media/abc`)).robots).toBeNull();
		expect((await probe(`${SITE}/services`)).robots).toBeNull();
	});

	it.each([
		"/marketplace/cart",
		"/marketplace/cart/item",
		"/marketplace/checkout",
		"/marketplace/checkout/pay",
		"/marketplace/orders",
		"/marketplace/orders/WW-1",
		"/marketplace/account",
		"/marketplace/account/login",
		"/api/marketplace/products",
		"/api/marketplace/admin/orders",
	])(
		"marks private marketplace path %s noindex",
		async (path: string): Promise<void> => {
			expect((await probe(`${SITE}${path}`)).robots).toBe("noindex, nofollow");
		},
	);

	it("keeps public marketplace pages indexable", async (): Promise<void> => {
		expect((await probe(`${SITE}/marketplace`)).robots).toBeNull();
		expect((await probe(`${SITE}/marketplace/catalog`)).robots).toBeNull();
		expect(
			(await probe(`${SITE}/marketplace/products/starter-kit`)).robots,
		).toBeNull();
	});
});
