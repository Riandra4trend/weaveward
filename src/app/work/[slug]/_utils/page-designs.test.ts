import type { TPageDesign } from "@/content/case-study-types";
import type { TCaseStudy } from "@/content/types";
import { describe, expect, it } from "vitest";
import {
	jsonLdPageCount,
	jsonLdTypes,
	livePageUrl,
	pageDesignViews,
} from "./page-designs";

const DEMO = "https://riandra4trend.github.io/weaveward-showcase/demo/";

const CAPTURE = { src: "/work/demo/home.png", width: 1440, height: 3000 };

const design = (path: string, jsonLd: string[]): TPageDesign => ({
	page: path,
	path,
	summary: "",
	jsonLd,
	laptop: CAPTURE,
	tablet: CAPTURE,
	mobile: CAPTURE,
});

const DESIGNS = [
	design("/", ["Organization", "WebSite"]),
	design("/rooms/", ["WebPage", "Organization"]),
	design("/about/", []),
];

describe("livePageUrl", (): void => {
	it("resolves a page path under the demo folder, with or without a trailing slash", (): void => {
		expect(livePageUrl(DEMO, "/")).toBe(DEMO);
		expect(livePageUrl(DEMO, "/rooms/")).toBe(`${DEMO}rooms/`);
		expect(livePageUrl(DEMO.slice(0, -1), "/rooms/")).toBe(`${DEMO}rooms/`);
	});
});

describe("pageDesignViews", (): void => {
	it("adds the live address only when the study has a live demo", (): void => {
		const study = { pageDesigns: DESIGNS, liveUrl: DEMO } as TCaseStudy;
		const [home, rooms] = pageDesignViews(study);
		expect(home.liveUrl).toBe(DEMO);
		expect(rooms.address).toBe(
			"riandra4trend.github.io/weaveward-showcase/demo/rooms/",
		);
		const offline = pageDesignViews({ pageDesigns: DESIGNS } as TCaseStudy);
		expect(offline[1].liveUrl).toBeUndefined();
		expect(offline[1].address).toBe("/rooms/");
		expect(pageDesignViews({} as TCaseStudy)).toEqual([]);
	});
});

describe("structured data summary", (): void => {
	it("lists each schema.org type once and counts the pages that carry JSON-LD", (): void => {
		expect(jsonLdTypes(DESIGNS)).toEqual([
			"Organization",
			"WebSite",
			"WebPage",
		]);
		expect(jsonLdPageCount(DESIGNS)).toBe(2);
	});
});
