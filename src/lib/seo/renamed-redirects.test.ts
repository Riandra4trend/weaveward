import { readdirSync } from "node:fs";
import path from "node:path";
import { A, D, S } from "@mobily/ts-belt";
import type { NextConfig } from "next";
import {
	getRedirectUrl,
	unstable_getResponseFromNextConfig,
} from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";
import {
	RENAMED_TEMPLATE_SLUG,
	RENAMED_WORK_SLUG,
} from "../../shared/renamed-slugs";
import { seoRedirects } from "./routing";

type TRedirectProbe = { status: number; redirect: string | null };

const SITE = "https://weaveward.com";
const MARKDOWN_EXTENSION = ".md";
const CONFIG: NextConfig = { redirects: async () => seoRedirects() };
const WORK_DIRECTORY = path.join(process.cwd(), "content", "work");
const MARKETPLACE_DIRECTORY = path.join(process.cwd(), "public", "marketplace");

const probe = async (url: string): Promise<TRedirectProbe> => {
	const response = await unstable_getResponseFromNextConfig({
		url,
		nextConfig: CONFIG,
	});
	return { status: response.status, redirect: getRedirectUrl(response) };
};

describe("Renamed project redirects", (): void => {
	it.each([
		[
			"/work/gerak-sportswear-activewear-store",
			"/work/ancang-athletics-activewear-store",
		],
		["/work/kasira-pos-erp.md", "/work/etalasa-pos-erp.md"],
		[
			"/marketplace/products/hollm-copier-parts-app",
			"/marketplace/products/fusera-copier-parts-app",
		],
		["/marketplace/products/laku-linen", "/marketplace/products/ademaya"],
		["/marketplace/products/ngejreng", "/marketplace/products/gincora"],
		["/marketplace/products/galak", "/marketplace/products/gincora"],
	])(
		"permanently redirects %s to %s",
		async (from: string, to: string): Promise<void> => {
			const renamed = await probe(`${SITE}${from}`);
			expect(renamed.status).toBe(308);
			expect(renamed.redirect).toBe(`${SITE}${to}`);
		},
	);

	it.each([
		"/work/ancang-athletics-activewear-store",
		"/work/seri-skin-skincare-store",
		"/marketplace/products/ademaya",
		"/marketplace/products/wibhawa",
	])("leaves %s alone", async (url: string): Promise<void> => {
		expect((await probe(`${SITE}${url}`)).redirect).toBeNull();
	});

	it("never chains one redirect into another", (): void => {
		const redirects = seoRedirects();
		const sources = A.map(redirects, (redirect): string => redirect.source);
		expect(
			A.filter(redirects, (redirect): boolean =>
				A.includes(sources, redirect.destination),
			),
		).toEqual([]);
	});

	it("points every renamed study and template at a page that exists", (): void => {
		const studies = A.map(readdirSync(WORK_DIRECTORY), (file: string): string =>
			S.replace(file, MARKDOWN_EXTENSION, ""),
		);
		const templates = readdirSync(MARKETPLACE_DIRECTORY);
		expect(
			A.reject(D.values(RENAMED_WORK_SLUG), (slug: string): boolean =>
				A.includes(studies, slug),
			),
		).toEqual([]);
		expect(
			A.reject(D.values(RENAMED_TEMPLATE_SLUG), (slug: string): boolean =>
				A.includes(templates, slug),
			),
		).toEqual([]);
		expect(
			A.filter(D.keys(RENAMED_WORK_SLUG), (slug: string): boolean =>
				A.includes(studies, slug),
			),
		).toEqual([]);
	});
});
