import type { ElementContent, Root } from "hast";
import rehypeStringify from "rehype-stringify";
import { unified } from "unified";
import { HAST_TYPE } from "./hast";

const stringifier = unified().use(rehypeStringify);

export const toHtml = (nodes: readonly ElementContent[]): string => {
	const root: Root = { type: HAST_TYPE.ROOT, children: [...nodes] };
	return String(stringifier.stringify(root));
};
