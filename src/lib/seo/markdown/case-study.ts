import type { TCaseStudy } from "@/content/types";
import { WORK_MESSAGE } from "@/messages";
import { workPath } from "@/shared/routes";
import { S } from "@mobily/ts-belt";
import type { TMarkdownDocument } from "./document";
import { commaList, normalizeNewlines } from "./format";
import { serviceNames } from "./sections";

export const caseStudyMarkdown = (
	study: TCaseStudy,
	markdown: string,
): TMarkdownDocument => ({
	path: workPath(study.slug),
	title: study.project,
	summary: study.summary,
	lead: [study.title],
	facts: [
		{ label: WORK_MESSAGE.GLANCE_YEAR, value: String(study.year) },
		{ label: WORK_MESSAGE.GLANCE_INDUSTRY, value: study.industry },
		{ label: WORK_MESSAGE.GLANCE_CONTEXT, value: study.client },
		{
			label: WORK_MESSAGE.GLANCE_CAPABILITIES,
			value: serviceNames(study.services),
		},
		{ label: WORK_MESSAGE.GLANCE_TECHNOLOGIES, value: commaList(study.stack) },
		{ label: WORK_MESSAGE.FACT_LIVE_DEMO, value: study.liveUrl ?? "" },
		{ label: WORK_MESSAGE.FACT_SOURCE, value: study.sourceUrl ?? "" },
	],
	body: S.trim(normalizeNewlines(markdown)),
});
