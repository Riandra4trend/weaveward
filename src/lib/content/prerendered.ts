import "server-only";

import rendered from "@/content/rendered.json";
import type { TArticle } from "@/content/types";
import type { TCaseStudyDetail } from "@/lib/case-study/types";

export type TRenderedContent = {
	articles: readonly TArticle[];
	caseStudies: readonly TCaseStudyDetail[];
};

const content = rendered as unknown as TRenderedContent;

export const PRERENDERED_ARTICLES: readonly TArticle[] = content.articles;

export const PRERENDERED_CASE_STUDIES: readonly TCaseStudyDetail[] =
	content.caseStudies;
