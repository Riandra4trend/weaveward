import { NAV_MESSAGE } from "@/messages";
import { articlePath, ROUTE, workPath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	ARIA_CURRENT,
	NAV_CTA,
	NAV_LINKS,
	navCurrent,
	navItems,
	type TNavItem,
	type TNavLink,
} from "./nav-links";

const ARTICLE_SLUG = "what-is-digital-transformation-smes";
const WORK_SLUG = "football-coach-ai";
const PREFIX_SIBLING = `${ROUTE.WORK}shop`;

describe("navCurrent", (): void => {
	it("marks the exact route as the current page", (): void => {
		expect(navCurrent(ROUTE.ARTICLES, ROUTE.ARTICLES)).toBe(ARIA_CURRENT.PAGE);
	});

	it("marks a route inside a section as the current section", (): void => {
		expect(navCurrent(articlePath(ARTICLE_SLUG), ROUTE.ARTICLES)).toBe(
			ARIA_CURRENT.SECTION,
		);
		expect(navCurrent(workPath(WORK_SLUG), ROUTE.WORK)).toBe(
			ARIA_CURRENT.SECTION,
		);
	});

	it("ignores routes that only share a prefix", (): void => {
		expect(navCurrent(PREFIX_SIBLING, ROUTE.WORK)).toBeUndefined();
		expect(navCurrent(ROUTE.HOME, ROUTE.SERVICES)).toBeUndefined();
	});
});

describe("navItems", (): void => {
	it("lists the sections in the agreed order with Articles pointing at the blog", (): void => {
		expect(A.map(NAV_LINKS, (link: TNavLink): string => link.label)).toEqual([
			NAV_MESSAGE.SERVICES,
			NAV_MESSAGE.WORK,
			NAV_MESSAGE.INDUSTRIES,
			NAV_MESSAGE.ARTICLES,
			NAV_MESSAGE.ABOUT,
			NAV_MESSAGE.MARKETPLACE,
		]);
		expect(
			A.find(
				NAV_LINKS,
				(link: TNavLink): boolean => link.label === NAV_MESSAGE.ARTICLES,
			),
		).toEqual({ href: ROUTE.ARTICLES, label: NAV_MESSAGE.ARTICLES });
		expect(NAV_CTA).toEqual({ href: ROUTE.CONTACT, label: NAV_MESSAGE.CTA });
	});

	it("marks only the section that contains the current route", (): void => {
		const current = A.filter(
			navItems(articlePath(ARTICLE_SLUG)),
			(item: TNavItem): boolean => item.current !== undefined,
		);
		expect(current).toEqual([
			{
				href: ROUTE.ARTICLES,
				label: NAV_MESSAGE.ARTICLES,
				current: ARIA_CURRENT.SECTION,
			},
		]);
	});

	it("marks nothing on routes outside the main sections", (): void => {
		expect(
			A.every(
				navItems(ROUTE.CONTACT),
				(item: TNavItem): boolean => item.current === undefined,
			),
		).toBe(true);
	});
});
