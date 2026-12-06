import type { TPageDesign } from "@/content/case-study-types";
import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { pageDesigns } from "./page-designs";

const FOLDER = "/work/clinic-queue-appointments";

const LAPTOP = { src: `${FOLDER}/screen-1.png`, width: 1440, height: 3200 };

const TABLET = { src: `${FOLDER}/screen-2.png`, width: 820, height: 4100 };

const MOBILE = { src: `${FOLDER}/screen-3.png`, width: 390, height: 5200 };

const HOME = {
	page: " Home ",
	path: "/",
	summary: " The landing page. ",
	jsonLd: ["Organization", " WebSite ", "Organization", ""],
	laptop: LAPTOP,
	tablet: TABLET,
	mobile: MOBILE,
};

describe("pageDesigns", (): void => {
	it("keeps a complete entry with trimmed text and unique JSON-LD types", (): void => {
		expect(pageDesigns([HOME])).toEqual([
			{
				page: "Home",
				path: "/",
				summary: "The landing page.",
				jsonLd: ["Organization", "WebSite"],
				laptop: LAPTOP,
				tablet: TABLET,
				mobile: MOBILE,
			},
		]);
	});

	it("treats JSON-LD and the summary as optional", (): void => {
		const [design] =
			pageDesigns([
				{
					page: "Rooms",
					path: "/rooms/",
					laptop: LAPTOP,
					tablet: TABLET,
					mobile: MOBILE,
				},
			]) ?? [];
		expect(design.jsonLd).toEqual([]);
		expect(design.summary).toBe("");
		expect(design.path).toBe("/rooms/");
	});

	it("drops an entry missing any device image", (): void => {
		expect(
			pageDesigns([
				{ ...HOME, laptop: undefined },
				{ ...HOME, tablet: { ...TABLET, src: `${FOLDER}/missing.png` } },
				{ ...HOME, mobile: { ...MOBILE, src: "https://example.com/a.png" } },
			]),
		).toBeUndefined();
	});

	it.each([
		{ width: 0 },
		{ width: -390 },
		{ width: 390.5 },
		{ height: "844" },
		{ height: undefined },
	])(
		"drops an entry whose capture has an invalid size %o",
		(size: Record<string, unknown>): void => {
			expect(
				pageDesigns([{ ...HOME, mobile: { ...MOBILE, ...size } }]),
			).toBeUndefined();
		},
	);

	it.each(["/rooms/?q=bali", "#/", "#/deals/42"])(
		"keeps the page path %s, including hash routes of single-page apps",
		(path: string): void => {
			expect(pageDesigns([{ ...HOME, path }])?.[0]?.path).toBe(path);
		},
	);

	it.each([
		"",
		"rooms",
		"#register",
		"//example.com",
		"/a b",
		"/../secret",
		"#/../secret",
		4,
	])("drops an entry with the path %s", (path: unknown): void => {
		expect(pageDesigns([{ ...HOME, path }])).toBeUndefined();
	});

	it("drops an entry without a page name and keeps the valid ones in order", (): void => {
		const designs = pageDesigns([
			{ ...HOME, page: " " },
			HOME,
			{ ...HOME, page: "Contact", path: "/contact/" },
		]);
		expect(
			A.map(designs ?? [], (design: TPageDesign): string => design.page),
		).toEqual(["Home", "Contact"]);
		expect(pageDesigns(undefined)).toBeUndefined();
		expect(pageDesigns(HOME)).toBeUndefined();
	});
});
