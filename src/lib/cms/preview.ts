import "server-only";
import { renderMarkdown } from "@/lib/markdown/render";
import { validateCmsMarkdown } from "./markdown";
import { parseCmsPreviewMarkdown } from "./request-input";
import type { TCmsPreview } from "./types";

export const previewCmsMarkdown = async (
	input: unknown,
): Promise<TCmsPreview> => {
	const markdown = parseCmsPreviewMarkdown(input);
	validateCmsMarkdown(markdown);
	const rendered = await renderMarkdown(markdown);
	return { html: rendered.html, toc: rendered.toc };
};
