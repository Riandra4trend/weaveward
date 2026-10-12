import { SERVICE_SLUG } from "@/content/types";
import { CMS_MESSAGE } from "@/messages";
import { servicePath } from "@/shared/routes";

export type TMarkdownSnippet = {
	before: string;
	after: string;
};

export type TMarkdownTool = {
	label: string;
	hint: string;
	snippet: TMarkdownSnippet;
};

const HEADING_MARK = "\n## ";
const BOLD_MARK = "**";
const LIST_MARK = "\n- ";
const LINK_OPEN = "[";
const LINK_CLOSE_OPEN = "](";
const LINK_CLOSE = ")";

export const MARKDOWN_TOOLS: readonly TMarkdownTool[] = [
	{
		label: CMS_MESSAGE.EDITOR.HEADING,
		hint: CMS_MESSAGE.EDITOR.HEADING_HINT,
		snippet: { before: HEADING_MARK, after: "" },
	},
	{
		label: CMS_MESSAGE.EDITOR.BOLD,
		hint: CMS_MESSAGE.EDITOR.BOLD_HINT,
		snippet: { before: BOLD_MARK, after: BOLD_MARK },
	},
	{
		label: CMS_MESSAGE.EDITOR.LIST,
		hint: CMS_MESSAGE.EDITOR.LIST_HINT,
		snippet: { before: LIST_MARK, after: "" },
	},
	{
		label: CMS_MESSAGE.EDITOR.LINK,
		hint: CMS_MESSAGE.EDITOR.LINK_HINT,
		snippet: {
			before: LINK_OPEN,
			after: `${LINK_CLOSE_OPEN}${servicePath(SERVICE_SLUG.WEB_APPS)}${LINK_CLOSE}`,
		},
	},
];
