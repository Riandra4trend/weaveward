import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { site } from "@/content/site";
import type { TCaseStudy, TIndustry, TService } from "@/content/types";
import type { TArticleSource, TCaseStudySource } from "@/lib/content";
import { SEO_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import { llmsOverview, marketplaceEntries } from "./llms";
import { articleMarkdown } from "./markdown/article";
import { caseStudyMarkdown } from "./markdown/case-study";
import { aboutMarkdown } from "./markdown/company";
import { contactMarkdown } from "./markdown/contact";
import { renderMarkdownSection } from "./markdown/document";
import { blocks, bulletList, heading, quote } from "./markdown/format";
import { industryMarkdown } from "./markdown/industry";
import { serviceMarkdown } from "./markdown/service";

export type TLlmsFullInput = {
	studies: readonly TCaseStudySource[];
	articles: readonly TArticleSource[];
};

const TITLE_LEVEL = 1;
const GROUP_LEVEL = 2;
const ENTRY_LEVEL = 3;
const TRAILING_NEWLINE = "\n";
const LLMS = SEO_MESSAGE.LLMS;

export const llmsFullText = (input: TLlmsFullInput): string => {
	const studies = A.map(
		input.studies,
		(source: TCaseStudySource): TCaseStudy => source.study,
	);
	return `${blocks([
		heading(TITLE_LEVEL, site.name),
		quote(site.description),
		llmsOverview(),
		heading(GROUP_LEVEL, LLMS.SECTION_COMPANY),
		renderMarkdownSection(aboutMarkdown(), ENTRY_LEVEL),
		renderMarkdownSection(contactMarkdown(), ENTRY_LEVEL),
		heading(GROUP_LEVEL, LLMS.SECTION_SERVICES),
		...A.map(services, (service: TService): string =>
			renderMarkdownSection(serviceMarkdown(service, studies), ENTRY_LEVEL),
		),
		heading(GROUP_LEVEL, LLMS.SECTION_INDUSTRIES),
		...A.map(industries, (industry: TIndustry): string =>
			renderMarkdownSection(industryMarkdown(industry, studies), ENTRY_LEVEL),
		),
		heading(GROUP_LEVEL, LLMS.SECTION_CASE_STUDIES),
		...A.map(input.studies, (source: TCaseStudySource): string =>
			renderMarkdownSection(
				caseStudyMarkdown(source.study, source.markdown),
				ENTRY_LEVEL,
			),
		),
		heading(GROUP_LEVEL, LLMS.SECTION_MARKETPLACE),
		bulletList(marketplaceEntries()),
		heading(GROUP_LEVEL, LLMS.SECTION_ARTICLES),
		...A.map(input.articles, (source: TArticleSource): string =>
			renderMarkdownSection(
				articleMarkdown(source.article, source.markdown),
				ENTRY_LEVEL,
			),
		),
	])}${TRAILING_NEWLINE}`;
};
