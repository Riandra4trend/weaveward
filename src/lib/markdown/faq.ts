import { A, G, S } from "@mobily/ts-belt";
import type { Element, ElementContent } from "hast";
import { toString as hastToString } from "hast-util-to-string";
import {
	DEFAULT_FAQ_ID,
	HTML_TAG,
	MARKDOWN_CLASS,
	SINGLE_SPACE,
	WHITESPACE_RUN,
} from "./constants";
import { element, plainText, textNode } from "./hast";
import { splitByHeading, type THeadingGroup } from "./split-headings";
import type { TFaqItem } from "./types";

export type TFaqAccordion = {
	section: Element;
	faq: TFaqItem[];
};

type TFaqEntry = {
	question: string;
	answer: Element;
};

const toEntry = (group: THeadingGroup<ElementContent>): TFaqEntry => ({
	question: plainText(group.heading),
	answer: element(HTML_TAG.DIV, { className: [MARKDOWN_CLASS.FAQ_ANSWER] }, [
		...group.nodes,
	]),
});

const faqItem = (entry: TFaqEntry): TFaqItem => ({
	question: entry.question,
	answer: S.trim(
		S.replaceByRe(hastToString(entry.answer), WHITESPACE_RUN, SINGLE_SPACE),
	),
});

const accordionItem = (entry: TFaqEntry): Element =>
	element(HTML_TAG.DETAILS, { className: [MARKDOWN_CLASS.FAQ_ITEM] }, [
		element(HTML_TAG.SUMMARY, {}, [textNode(entry.question)]),
		entry.answer,
	]);

const headingId = (heading: Element): string => {
	const id = heading.properties?.id;
	return G.isNullable(id) ? DEFAULT_FAQ_ID : String(id);
};

export const faqAccordion = (
	heading: Element,
	nodes: readonly ElementContent[],
): TFaqAccordion | undefined => {
	const split = splitByHeading(nodes, HTML_TAG.H3);
	if (A.isEmpty(split.groups)) {
		return undefined;
	}
	const entries = A.map(split.groups, toEntry);
	const section = element(
		HTML_TAG.SECTION,
		{ className: [MARKDOWN_CLASS.FAQ], ariaLabelledBy: [headingId(heading)] },
		[
			heading,
			...split.before,
			element(HTML_TAG.DIV, { className: [MARKDOWN_CLASS.FAQ_LIST] }, [
				...A.map(entries, accordionItem),
			]),
		],
	);
	return { section, faq: [...A.map(entries, faqItem)] };
};
