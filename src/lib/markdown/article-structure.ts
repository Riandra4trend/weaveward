import type { TTocItem } from "@/content/types";
import { A, O, S } from "@mobily/ts-belt";
import type { Element, Root, RootContent } from "hast";
import type { Plugin, Transformer } from "unified";
import type { VFile } from "vfile";
import { FAQ_HEADINGS, HTML_TAG } from "./constants";
import { faqAccordion } from "./faq";
import {
	isBlank,
	isElement,
	isElementContent,
	plainText,
	propertyText,
} from "./hast";
import type { TFaqItem, TStructureData } from "./types";

type TStructuredTree = {
	tree: Root;
	faq: TFaqItem[];
};

const ID_PROPERTY = "id";

const isHeading = (node: RootContent): node is Element =>
	isElement(node, HTML_TAG.H2);

const isFaqHeading = (node: RootContent): boolean =>
	isHeading(node) && A.includes(FAQ_HEADINGS, S.toLowerCase(plainText(node)));

const isMeaningful = (node: RootContent): boolean => !isBlank(node);

const tableOfContents = (tree: Root): TTocItem[] => [
	...A.filterMap(tree.children, (node: RootContent): TTocItem | undefined =>
		isHeading(node) && !S.isEmpty(propertyText(node, ID_PROPERTY))
			? { id: propertyText(node, ID_PROPERTY), text: plainText(node) }
			: undefined,
	),
];

const sectionEnd = (children: readonly RootContent[], start: number): number =>
	O.getWithDefault(
		O.map(
			A.getIndexBy(A.sliceToEnd(children, start), isHeading),
			(offset: number): number => start + offset,
		),
		A.length(children),
	);

const withFaqAccordion = (tree: Root): TStructuredTree => {
	const start = A.getIndexBy(tree.children, isFaqHeading);
	if (O.isNone(start)) {
		return { tree, faq: [] };
	}
	const end = sectionEnd(tree.children, start + 1);
	const nodes = A.filter(
		A.slice(tree.children, start + 1, end - start - 1),
		isMeaningful,
	);
	const heading = tree.children[start];
	const accordion = isHeading(heading)
		? faqAccordion(heading, A.filter(nodes, isElementContent))
		: undefined;
	if (accordion === undefined) {
		return { tree, faq: [] };
	}
	return {
		tree: {
			...tree,
			children: [
				...A.take(tree.children, start),
				accordion.section,
				...A.sliceToEnd(tree.children, end),
			],
		},
		faq: accordion.faq,
	};
};

export const rehypeArticleStructure: Plugin<[], Root> =
	(): Transformer<Root> =>
	(tree: Root, file: VFile): Root => {
		const data = file.data as Partial<TStructureData>;
		const structured = withFaqAccordion(tree);
		data.toc = tableOfContents(tree);
		data.faq = structured.faq;
		return structured.tree;
	};
