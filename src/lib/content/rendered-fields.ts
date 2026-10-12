import type { TArticle } from "@/content/types";
import type { TRenderedMarkdown } from "@/lib/markdown/render";
import { A } from "@mobily/ts-belt";

export type TRenderedArticleFields = Pick<
	TArticle,
	"readingMinutes" | "html" | "toc" | "faq" | "wordCount"
>;

export const renderedArticleFields = (
	rendered: TRenderedMarkdown,
): TRenderedArticleFields => ({
	readingMinutes: rendered.readingMinutes,
	html: rendered.html,
	toc: rendered.toc,
	...(A.isNotEmpty(rendered.faq) ? { faq: rendered.faq } : {}),
	wordCount: rendered.words,
});
