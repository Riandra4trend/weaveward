import { A, O, S } from "@mobily/ts-belt";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
	TECH_GROUPS,
	TECH_ITEMS,
	type TTechItem,
	type TTechStackGroup,
} from "@/content/tech-stack";
import { TechMarquee } from "./tech-marquee";
import { TechStackGrid } from "./tech-stack-grid";

const LIST_PATTERN = /<ul[^>]*>[\s\S]*?<\/ul>/g;
const ID_PATTERN = /\sid="([^"]+)"/g;
const USE_PATTERN = /<use href="#([^"]+)"/g;
const LABELLED_BY_PATTERN = /aria-labelledby="([^"]+)"/g;
const FOCUSABLE_PATTERN = /<(a|button|input|select|textarea)\b|tabindex=/;
const HIDDEN_LIST_PATTERN = /^<ul[^>]*aria-hidden="true"/;
const LABELLED_LIST_PATTERN = /^<ul[^>]*aria-labelledby="/;
const SPRITE_REFERENCE = "<use";
const EMPTY = "";

const captures = (markup: string, pattern: RegExp): readonly string[] =>
	A.map(
		[...markup.matchAll(pattern)],
		(match: RegExpExecArray): string => match[1],
	);

const matches = (text: string, pattern: RegExp): boolean =>
	O.isSome(S.match(text, pattern));

const listsIn = (markup: string): readonly string[] =>
	O.getWithDefault<readonly string[]>(S.match(markup, LIST_PATTERN), []);

const isHiddenList = (list: string): boolean =>
	matches(list, HIDDEN_LIST_PATTERN);

const badgeText = (item: TTechItem): string => `>${item.name}</span>`;

const marquee = renderToStaticMarkup(createElement(TechMarquee));
const grid = renderToStaticMarkup(createElement(TechStackGrid));

describe("TechMarquee", () => {
	it("renders each group twice and hides only the duplicate copy", (): void => {
		const lists = listsIn(marquee);
		const hidden = A.filter(lists, isHiddenList);
		const visible = A.reject(lists, isHiddenList);
		expect(A.length(lists)).toBe(A.length(TECH_GROUPS) * 2);
		expect(A.length(hidden)).toBe(A.length(TECH_GROUPS));
		expect(
			A.every(visible, (list: string): boolean =>
				matches(list, LABELLED_LIST_PATTERN),
			),
		).toBe(true);
		expect(
			A.some(hidden, (list: string): boolean =>
				matches(list, FOCUSABLE_PATTERN),
			),
		).toBe(false);
	});

	it("names every technology in the lists exposed to assistive technology", (): void => {
		const visible = A.join(A.reject(listsIn(marquee), isHiddenList), EMPTY);
		A.forEach(TECH_ITEMS, (item: TTechItem): void => {
			expect(visible).toContain(badgeText(item));
		});
	});

	it("resolves every logo and list label to an element on the page", (): void => {
		const ids = captures(marquee, ID_PATTERN);
		expect(A.uniq(ids)).toEqual(ids);
		A.forEach(
			[
				...captures(marquee, USE_PATTERN),
				...captures(marquee, LABELLED_BY_PATTERN),
			],
			(reference: string): void => {
				expect(ids).toContain(reference);
			},
		);
	});
});

describe("TechStackGrid", () => {
	it("lists every group once, with inline logos and a rendered label", (): void => {
		const ids = captures(grid, ID_PATTERN);
		expect(A.length(listsIn(grid))).toBe(A.length(TECH_GROUPS));
		expect(grid).not.toContain(SPRITE_REFERENCE);
		A.forEach(TECH_GROUPS, (group: TTechStackGroup): void => {
			expect(grid).toContain(group.label);
		});
		A.forEach(captures(grid, LABELLED_BY_PATTERN), (label: string): void => {
			expect(ids).toContain(label);
		});
		A.forEach(TECH_ITEMS, (item: TTechItem): void => {
			expect(grid).toContain(badgeText(item));
		});
	});
});
