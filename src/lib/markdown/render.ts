import { A, G, S } from "@mobily/ts-belt";
import type { Root as THastRoot } from "hast";
import type { Root as TMdastRoot } from "mdast";
import { toString as mdastToString } from "mdast-util-to-string";
import rehypeHighlight from "rehype-highlight";
import rehypeSanitize from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { VFile } from "vfile";
import { rehypeArticleStructure } from "./article-structure";
import {
	MIN_READING_MINUTES,
	PLAIN_TEXT_LANGUAGES,
	WHITESPACE,
	WORD_CHARACTER,
	WORDS_PER_MINUTE,
} from "./constants";
import { rehypeEnhance } from "./enhance";
import { SANITIZE_SCHEMA } from "./sanitize-schema";
import type {
	TRenderedDocument,
	TRenderedMarkdown,
	TRenderOptions,
	TStructureData,
} from "./types";

export type {
	TFaqItem,
	TRenderedDocument,
	TRenderedMarkdown,
	TRenderOptions,
} from "./types";

const isWord = (word: string | null | undefined): boolean =>
	G.isString(word) && WORD_CHARACTER.test(word);

const countWords = (tree: TMdastRoot): number =>
	A.length(A.filter(S.splitByRe(mdastToString(tree), WHITESPACE), isWord));

const readingMinutes = (words: number): number =>
	Math.max(MIN_READING_MINUTES, Math.ceil(words / WORDS_PER_MINUTE));

export const renderMarkdownDocument = async (
	markdown: string,
	options: TRenderOptions = {},
): Promise<TRenderedDocument> => {
	const mdast = unified().use(remarkParse).use(remarkGfm).parse(markdown);
	const words = countWords(mdast);
	const processor = unified()
		.use(remarkRehype, { allowDangerousHtml: false })
		.use(rehypeSanitize, SANITIZE_SCHEMA)
		.use(rehypeSlug)
		.use(rehypeArticleStructure)
		.use(rehypeEnhance, options)
		.use(rehypeHighlight, { detect: false, plainText: PLAIN_TEXT_LANGUAGES })
		.use(rehypeStringify);
	const file = new VFile();
	const tree: THastRoot = await processor.run(mdast, file);
	const data = file.data as Partial<TStructureData>;
	return {
		html: String(processor.stringify(tree, file)),
		toc: data.toc ?? [],
		faq: data.faq ?? [],
		words,
		readingMinutes: readingMinutes(words),
		tree,
	};
};

export const renderMarkdown = async (
	markdown: string,
	options: TRenderOptions = {},
): Promise<TRenderedMarkdown> => {
	const document = await renderMarkdownDocument(markdown, options);
	return {
		html: document.html,
		toc: document.toc,
		faq: document.faq,
		words: document.words,
		readingMinutes: document.readingMinutes,
	};
};
