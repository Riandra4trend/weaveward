import {
	HTML_TAG,
	SINGLE_SPACE,
	WHITESPACE_RUN,
} from "@/lib/markdown/constants";
import { plainText, propertyText } from "@/lib/markdown/hast";
import {
	splitByHeading,
	type THeadingGroup,
} from "@/lib/markdown/split-headings";
import { toHtml } from "@/lib/markdown/to-html";
import { A, S } from "@mobily/ts-belt";
import type { ElementContent } from "hast";
import { toString as hastToString } from "hast-util-to-string";
import type { TCaseStudyStep } from "./types";

export type TStepSplit = {
	before: readonly ElementContent[];
	steps: readonly TCaseStudyStep[];
};

const ID_PROPERTY = "id";

const nodesText = (nodes: readonly ElementContent[]): string =>
	S.trim(
		S.replaceByRe(
			A.join(
				A.map(nodes, (node: ElementContent): string => hastToString(node)),
				SINGLE_SPACE,
			),
			WHITESPACE_RUN,
			SINGLE_SPACE,
		),
	);

const toStep = (group: THeadingGroup<ElementContent>): TCaseStudyStep => ({
	id: propertyText(group.heading, ID_PROPERTY),
	title: plainText(group.heading),
	html: toHtml(group.nodes),
	text: nodesText(group.nodes),
});

export const splitSteps = (nodes: readonly ElementContent[]): TStepSplit => {
	const split = splitByHeading(nodes, HTML_TAG.H3);
	return { before: split.before, steps: A.map(split.groups, toStep) };
};
