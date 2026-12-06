import { studyJsonLd } from "@/app/work/[slug]/_utils/study-schema";
import { PORTFOLIO_GROUP, type TPageDesign } from "@/content/case-study-types";
import { caseStudyMarkdown } from "@/lib/seo/markdown/case-study";
import { renderMarkdownPage } from "@/lib/seo/markdown/document";
import { labelled } from "@/lib/seo/markdown/format";
import type { TSchemaNode } from "@/lib/seo/schema/constants";
import { WORK_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	conceptStudyDocument,
	prerenderedConceptStudy,
} from "./concept-study.fixture";

describe("concept study fixture, showcase fields", (): void => {
	it("carries the live demo, source, discovery links and complete page designs into the JSON", async (): Promise<void> => {
		const study = await prerenderedConceptStudy();
		const demo =
			"https://riandra4trend.github.io/weaveward-showcase/concept-study-fixture/";
		expect(study.liveUrl).toBe(demo);
		expect(study.sourceUrl).toBe(
			"https://github.com/Riandra4trend/weaveward-showcase",
		);
		expect(study.portfolioGroup).toBe(PORTFOLIO_GROUP.BUSINESS_SYSTEMS);
		expect(study.discovery).toEqual({
			llmsTxt: `${demo}llms.txt`,
			llmsFullTxt: `${demo}llms-full.txt`,
			sitemap: `${demo}sitemap.xml`,
		});
		expect(
			A.map(
				study.pageDesigns ?? [],
				(design: TPageDesign): string => design.page,
			),
		).toEqual(["Dispatch board", "Route detail"]);
		expect(study.pageDesigns?.[0]).toEqual({
			page: "Dispatch board",
			path: "/",
			summary: "Every route of the day with its constraints.",
			jsonLd: ["WebSite", "Organization"],
			laptop: {
				src: "/work/clinic-queue-appointments/screen-1.png",
				width: 1440,
				height: 900,
			},
			tablet: {
				src: "/work/clinic-queue-appointments/screen-2.png",
				width: 1440,
				height: 900,
			},
			mobile: {
				src: "/work/clinic-queue-appointments/screen-3.png",
				width: 1440,
				height: 900,
			},
		});
	});

	it("lists the live demo and source in the Markdown twin and the demo URL in the structured data", async (): Promise<void> => {
		const study = await prerenderedConceptStudy();
		const twin = renderMarkdownPage(
			caseStudyMarkdown(study, conceptStudyDocument().content),
		);
		expect(twin).toContain(
			`- ${labelled(WORK_MESSAGE.FACT_LIVE_DEMO, study.liveUrl ?? "")}\n`,
		);
		expect(twin).toContain(
			`- ${labelled(WORK_MESSAGE.FACT_SOURCE, study.sourceUrl ?? "")}\n`,
		);
		const graph = studyJsonLd(study)["@graph"] as readonly TSchemaNode[];
		expect(graph[1].about).toMatchObject({ url: study.liveUrl });
		const offline = { ...study, liveUrl: undefined, sourceUrl: undefined };
		const offlineTwin = renderMarkdownPage(
			caseStudyMarkdown(offline, conceptStudyDocument().content),
		);
		expect(offlineTwin).not.toContain(WORK_MESSAGE.FACT_LIVE_DEMO);
		expect(offlineTwin).not.toContain(`${WORK_MESSAGE.FACT_SOURCE}:`);
		expect(
			(studyJsonLd(offline)["@graph"] as readonly TSchemaNode[])[1].about,
		).not.toHaveProperty("url");
	});
});
