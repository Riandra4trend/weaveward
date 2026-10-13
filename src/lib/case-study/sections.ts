import { HTML_TAG } from "@/lib/markdown/constants";
import {
	isBlank,
	isElement,
	isElementContent,
	plainText,
	propertyText,
} from "@/lib/markdown/hast";
import {
	splitByHeading,
	type THeadingGroup,
} from "@/lib/markdown/split-headings";
import { toHtml } from "@/lib/markdown/to-html";
import { A, O } from "@mobily/ts-belt";
import type { Element, ElementContent, Root, RootContent } from "hast";
import { match, P } from "ts-pattern";
import { sectionKind } from "./headings";
import { isItemList, listItems } from "./items";
import { sectionLinks } from "./links";
import { leadStatement } from "./statement";
import { splitSteps } from "./steps";
import {
	CASE_STUDY_SECTION_KIND,
	type TCaseStudySection,
	type TCaseStudySectionKind,
} from "./types";

type TSectionSource = {
	heading?: Element;
	nodes: readonly ElementContent[];
};

type TSectionContent = Pick<TCaseStudySection, "items" | "steps"> & {
	blocks: readonly ElementContent[];
};

export const PREAMBLE_SECTION_ID = "overview";

const ID_PROPERTY = "id";

const isSectionNode = (node: RootContent): node is ElementContent =>
	isElementContent(node) && !isBlank(node);

const itemListContent = (body: readonly ElementContent[]): TSectionContent => {
	const list = O.toUndefined(A.find(body, isItemList));
	return {
		blocks: A.filter(body, (node: ElementContent): boolean => node !== list),
		items: isElement(list) ? listItems(list) : [],
		steps: [],
	};
};

const approachContent = (body: readonly ElementContent[]): TSectionContent => {
	const split = splitSteps(body);
	return { blocks: split.before, items: [], steps: split.steps };
};

const sectionContent = (
	kind: TCaseStudySectionKind,
	body: readonly ElementContent[],
): TSectionContent =>
	match(kind)
		.with(
			P.union(
				CASE_STUDY_SECTION_KIND.BUILT,
				CASE_STUDY_SECTION_KIND.ENGINEERING,
				CASE_STUDY_SECTION_KIND.DESIGN,
			),
			(): TSectionContent => itemListContent(body),
		)
		.with(
			CASE_STUDY_SECTION_KIND.APPROACH,
			(): TSectionContent => approachContent(body),
		)
		.with(
			P.union(
				CASE_STUDY_SECTION_KIND.CHALLENGE,
				CASE_STUDY_SECTION_KIND.STAGE,
				CASE_STUDY_SECTION_KIND.FIT,
				CASE_STUDY_SECTION_KIND.OTHER,
			),
			(): TSectionContent => ({ blocks: body, items: [], steps: [] }),
		)
		.exhaustive();

const buildSection = (source: TSectionSource): TCaseStudySection => {
	const title = source.heading === undefined ? "" : plainText(source.heading);
	const kind =
		source.heading === undefined
			? CASE_STUDY_SECTION_KIND.OTHER
			: sectionKind(title);
	const first = O.toUndefined(A.head(source.nodes));
	const lead = isElement(first, HTML_TAG.P) ? first : undefined;
	const content = sectionContent(
		kind,
		lead === undefined ? source.nodes : A.drop(source.nodes, 1),
	);
	return {
		kind,
		id:
			source.heading === undefined
				? PREAMBLE_SECTION_ID
				: propertyText(source.heading, ID_PROPERTY),
		title,
		lead: lead === undefined ? "" : toHtml([lead]),
		statement:
			kind === CASE_STUDY_SECTION_KIND.CHALLENGE && lead !== undefined
				? leadStatement(lead)
				: undefined,
		blocks: A.map(content.blocks, (node: ElementContent): string =>
			toHtml([node]),
		),
		items: content.items,
		steps: content.steps,
		links: sectionLinks(source.nodes),
	};
};

const sectionSources = (tree: Root): readonly TSectionSource[] => {
	const split = splitByHeading(
		A.filter(tree.children, isSectionNode),
		HTML_TAG.H2,
	);
	const preamble: readonly TSectionSource[] = A.isEmpty(split.before)
		? []
		: [{ nodes: split.before }];
	return [
		...preamble,
		...A.map(
			split.groups,
			(group: THeadingGroup<ElementContent>): TSectionSource => ({
				heading: group.heading,
				nodes: group.nodes,
			}),
		),
	];
};

export const toCaseStudySections = (tree: Root): readonly TCaseStudySection[] =>
	A.map(sectionSources(tree), buildSection);
