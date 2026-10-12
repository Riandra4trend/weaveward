import { absoluteUrl } from "@/content/site";
import { SEO_MESSAGE } from "@/messages";
import { A, S } from "@mobily/ts-belt";
import {
	blocks,
	bulletList,
	heading,
	labelled,
	quote,
	shiftHeadings,
} from "./format";

export type TMarkdownFact = {
	label: string;
	value: string;
};

export type TMarkdownDocument = {
	path: string;
	title: string;
	summary: string;
	lead: readonly string[];
	facts: readonly TMarkdownFact[];
	body: string;
};

const PAGE_LEVEL = 1;
const TRAILING_NEWLINE = "\n";
const EMPTY = "";

const factList = (document: TMarkdownDocument): string =>
	bulletList([
		labelled(SEO_MESSAGE.MARKDOWN.FACT_URL, absoluteUrl(document.path)),
		...A.map(
			A.filter(document.facts, (fact: TMarkdownFact): boolean =>
				S.isNotEmpty(S.trim(fact.value)),
			),
			(fact: TMarkdownFact): string => labelled(fact.label, fact.value),
		),
	]);

export const renderMarkdownSection = (
	document: TMarkdownDocument,
	level: number,
): string =>
	blocks([
		heading(level, document.title),
		S.isEmpty(S.trim(document.summary)) ? EMPTY : quote(document.summary),
		...document.lead,
		factList(document),
		shiftHeadings(document.body, level - PAGE_LEVEL),
	]);

export const renderMarkdownPage = (document: TMarkdownDocument): string =>
	`${renderMarkdownSection(document, PAGE_LEVEL)}${TRAILING_NEWLINE}`;
