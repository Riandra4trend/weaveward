import { A } from "@mobily/ts-belt";
import type { Element } from "hast";
import { match } from "ts-pattern";
import { isElement, type THastNode } from "./hast";

export type THeadingGroup<TNode extends THastNode> = {
	heading: Element;
	nodes: readonly TNode[];
};

export type THeadingSplit<TNode extends THastNode> = {
	before: readonly TNode[];
	groups: readonly THeadingGroup<TNode>[];
};

const appendToLast = <TNode extends THastNode>(
	groups: readonly THeadingGroup<TNode>[],
	node: TNode,
): readonly THeadingGroup<TNode>[] =>
	A.mapWithIndex(
		groups,
		(index: number, group: THeadingGroup<TNode>): THeadingGroup<TNode> =>
			index === A.length(groups) - 1
				? { ...group, nodes: [...group.nodes, node] }
				: group,
	);

const addNode = <TNode extends THastNode>(
	split: THeadingSplit<TNode>,
	node: TNode,
	tag: string,
): THeadingSplit<TNode> =>
	match(node)
		.when(
			(candidate: TNode): candidate is TNode & Element =>
				isElement(candidate, tag),
			(heading: TNode & Element): THeadingSplit<TNode> => ({
				...split,
				groups: [...split.groups, { heading, nodes: [] }],
			}),
		)
		.when(
			(): boolean => A.isEmpty(split.groups),
			(): THeadingSplit<TNode> => ({
				...split,
				before: [...split.before, node],
			}),
		)
		.otherwise(
			(): THeadingSplit<TNode> => ({
				...split,
				groups: appendToLast(split.groups, node),
			}),
		);

export const splitByHeading = <TNode extends THastNode>(
	nodes: readonly TNode[],
	tag: string,
): THeadingSplit<TNode> => {
	const empty: THeadingSplit<TNode> = { before: [], groups: [] };
	return A.reduce(
		nodes,
		empty,
		(split: THeadingSplit<TNode>, node: TNode): THeadingSplit<TNode> =>
			addNode(split, node, tag),
	);
};
