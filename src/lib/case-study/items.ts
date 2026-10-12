import { BLOCK_TAGS, HTML_TAG } from "@/lib/markdown/constants";
import {
	element,
	isBlank,
	isElement,
	isText,
	plainText,
	textNode,
} from "@/lib/markdown/hast";
import { toHtml } from "@/lib/markdown/to-html";
import { A, O, S } from "@mobily/ts-belt";
import type { Element, ElementContent } from "hast";
import type { TCaseStudyItem } from "./types";

type TParagraphRun = {
	blocks: readonly ElementContent[];
	inline: readonly ElementContent[];
};

const TRAILING_FULL_STOP = /\.$/;

const LEADING_WHITESPACE = /^\s+/;

const meaningful = (
	nodes: readonly ElementContent[],
): readonly ElementContent[] =>
	A.filter(nodes, (node: ElementContent): boolean => !isBlank(node));

const firstMeaningful = (node: Element): ElementContent | undefined =>
	O.toUndefined(A.head(meaningful(node.children)));

const leadContainer = (item: Element): Element | undefined => {
	const first = firstMeaningful(item);
	if (isElement(first, HTML_TAG.STRONG)) {
		return item;
	}
	return isElement(first, HTML_TAG.P) &&
		isElement(firstMeaningful(first), HTML_TAG.STRONG)
		? first
		: undefined;
};

const isBlock = (node: ElementContent): boolean =>
	isElement(node) && A.includes(BLOCK_TAGS, node.tagName);

const trimStart = (
	nodes: readonly ElementContent[],
): readonly ElementContent[] => {
	const first = O.toUndefined(A.head(nodes));
	if (!isText(first)) {
		return nodes;
	}
	const value = S.replaceByRe(first.value, LEADING_WHITESPACE, "");
	return S.isEmpty(value)
		? A.drop(nodes, 1)
		: [textNode(value), ...A.drop(nodes, 1)];
};

const closeRun = (run: TParagraphRun): readonly ElementContent[] =>
	A.isEmpty(meaningful(run.inline))
		? run.blocks
		: [...run.blocks, element(HTML_TAG.P, {}, [...run.inline])];

const addToRun = (run: TParagraphRun, node: ElementContent): TParagraphRun =>
	isBlock(node)
		? { blocks: [...closeRun(run), node], inline: [] }
		: { ...run, inline: [...run.inline, node] };

const toParagraphs = (
	nodes: readonly ElementContent[],
): readonly ElementContent[] =>
	closeRun(A.reduce(nodes, { blocks: [], inline: [] }, addToRun));

const afterLead = (
	container: Element,
	lead: ElementContent,
): readonly ElementContent[] =>
	A.sliceToEnd(
		container.children,
		O.getWithDefault(
			A.getIndexBy(
				container.children,
				(node: ElementContent): boolean => node === lead,
			),
			0,
		) + 1,
	);

const detailNodes = (
	item: Element,
	container: Element,
	lead: ElementContent,
): readonly ElementContent[] => {
	const inline = toParagraphs(trimStart(afterLead(container, lead)));
	return container === item
		? inline
		: [...inline, ...meaningful(afterLead(item, container))];
};

const toItem = (item: Element): TCaseStudyItem | undefined => {
	const container = leadContainer(item);
	const lead = container === undefined ? undefined : firstMeaningful(container);
	if (container === undefined || !isElement(lead)) {
		return undefined;
	}
	return {
		title: S.trim(S.replaceByRe(plainText(lead), TRAILING_FULL_STOP, "")),
		html: toHtml(detailNodes(item, container, lead)),
	};
};

const listEntries = (list: Element): readonly Element[] =>
	A.filter(list.children, (node: ElementContent): node is Element =>
		isElement(node, HTML_TAG.LI),
	);

export const isItemList = (node: ElementContent): node is Element =>
	isElement(node, HTML_TAG.UL) &&
	A.isNotEmpty(listEntries(node)) &&
	A.every(
		listEntries(node),
		(entry: Element): boolean => leadContainer(entry) !== undefined,
	);

export const listItems = (list: Element): readonly TCaseStudyItem[] =>
	A.filterMap(listEntries(list), (entry: Element): TCaseStudyItem | undefined =>
		toItem(entry),
	);
