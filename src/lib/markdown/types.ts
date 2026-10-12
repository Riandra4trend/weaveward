import type { TTocItem } from "@/content/types";
import type { Root } from "hast";

export type TFaqItem = { question: string; answer: string };

export type TRenderOptions = {
	siteUrl?: string;
};

export type TRenderedMarkdown = {
	html: string;
	toc: TTocItem[];
	faq: TFaqItem[];
	words: number;
	readingMinutes: number;
};

export type TRenderedDocument = TRenderedMarkdown & {
	tree: Root;
};

export type TStructureData = {
	toc: TTocItem[];
	faq: TFaqItem[];
};
