import { studyJsonLd } from "@/app/work/[slug]/_utils/study-schema";
import { STACK_LAYER } from "@/content/case-study-types";
import { CASE_STUDY_STATUS } from "@/content/types";
import { caseStudyMarkdown } from "@/lib/seo/markdown/case-study";
import { renderMarkdownPage } from "@/lib/seo/markdown/document";
import type { TSchemaNode } from "@/lib/seo/schema/constants";
import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	conceptStudyDocument,
	prerenderedConceptStudy,
} from "./concept-study.fixture";
import { stackLayerRows, type TStackLayerRow } from "./layer-rows";
import { capabilityCount } from "./select";
import { sectionOf } from "./sections.fixture";
import {
	CASE_STUDY_SECTION_KIND,
	type TCaseStudyItem,
	type TCaseStudySection,
} from "./types";

const titles = (items: readonly TCaseStudyItem[]): readonly string[] =>
	A.map(items, (item: TCaseStudyItem): string => item.title);

describe("concept study fixture, from Markdown to the pre-rendered JSON", (): void => {
	it("keeps the Concept status in the data and reads the canonical sections in order", async (): Promise<void> => {
		const study = await prerenderedConceptStudy();
		expect(study.status).toBe(CASE_STUDY_STATUS.CONCEPT);
		expect(
			A.map(
				study.sections,
				(section: TCaseStudySection): string => section.kind,
			),
		).toEqual([
			CASE_STUDY_SECTION_KIND.CHALLENGE,
			CASE_STUDY_SECTION_KIND.BUILT,
			CASE_STUDY_SECTION_KIND.APPROACH,
			CASE_STUDY_SECTION_KIND.ENGINEERING,
			CASE_STUDY_SECTION_KIND.DESIGN,
			CASE_STUDY_SECTION_KIND.FIT,
		]);
		expect(
			A.map(study.sections, (section: TCaseStudySection): string => section.id),
		).toEqual([
			"the-challenge",
			"what-we-built",
			"how-it-works",
			"engineering-insights",
			"design-system",
			"where-this-fits",
		]);
		expect(capabilityCount(study)).toBe(2);
		expect(
			A.length(
				sectionOf(study.sections, CASE_STUDY_SECTION_KIND.APPROACH).steps,
			),
		).toBe(2);
	});

	it("turns the bold-lead lists of both new sections into items", async (): Promise<void> => {
		const study = await prerenderedConceptStudy();
		const engineering = sectionOf(
			study.sections,
			CASE_STUDY_SECTION_KIND.ENGINEERING,
		);
		expect(engineering.title).toBe("Engineering insights");
		expect(engineering.lead).toBe(
			"<p>The design keeps the rules on the server and the model behind one narrow interface.</p>",
		);
		expect(titles(engineering.items)).toEqual([
			"Rules before models",
			"One source of truth",
			"Replaceable scoring",
		]);
		expect(engineering.items[0].html).toBe(
			"<p>Hard constraints stay in code that can be tested. The model only ranks options that already pass those rules</p>",
		);
		expect(engineering.blocks).toEqual([
			"<p>Each decision maps to one module boundary in the code.</p>",
		]);
		const design = sectionOf(study.sections, CASE_STUDY_SECTION_KIND.DESIGN);
		expect(design.lead).toBe(
			"<p>A calm, high-contrast language keeps attention on the exceptions that need a person.</p>",
		);
		expect(titles(design.items)).toEqual([
			"Colour",
			"Typography",
			"Components",
			"Accessibility",
		]);
		expect(design.blocks).toEqual([]);
	});

	it("carries only the valid stack layers and swatches into the JSON", async (): Promise<void> => {
		const study = await prerenderedConceptStudy();
		expect(study.stackLayers).toEqual({
			[STACK_LAYER.FRONTEND]: ["React", "TypeScript"],
			[STACK_LAYER.BACKEND]: ["FastAPI"],
			[STACK_LAYER.DATA]: ["PostgreSQL"],
			[STACK_LAYER.AI]: ["ONNX Runtime"],
		});
		expect(study.designPalette).toEqual([
			{ name: "Basalt", hex: "#1c1917", role: "Text and icons" },
			{
				name: "Signal amber",
				hex: "#f59e0b",
				role: "Attention states, always paired with a text label",
			},
			{ name: "Chalk", hex: "#fafaf9" },
		]);
	});

	it("derives the stack-by-layer rows in canonical layer order", async (): Promise<void> => {
		const rows = stackLayerRows((await prerenderedConceptStudy()).stackLayers);
		expect(A.map(rows, (row: TStackLayerRow): string => row.label)).toEqual([
			"Frontend",
			"Backend",
			"Data",
			"AI",
		]);
		expect(rows[0]).toEqual({
			layer: STACK_LAYER.FRONTEND,
			label: "Frontend",
			items: ["React", "TypeScript"],
		});
		expect(stackLayerRows(undefined)).toEqual([]);
	});

	it("keeps the status out of the structured data and the Markdown twin", async (): Promise<void> => {
		const study = await prerenderedConceptStudy();
		const graph = studyJsonLd(study)["@graph"] as readonly TSchemaNode[];
		expect(graph[1]).not.toHaveProperty("creativeWorkStatus");
		expect(JSON.stringify(graph)).not.toContain(
			`"${CASE_STUDY_STATUS.CONCEPT}"`,
		);
		const twin = renderMarkdownPage(
			caseStudyMarkdown(study, conceptStudyDocument().content),
		);
		expect(twin).not.toContain(`: ${CASE_STUDY_STATUS.CONCEPT}`);
		expect(twin).not.toContain("Stage");
		expect(twin).toContain("## What we built");
		expect(twin).toContain("## Engineering insights");
		expect(twin).toContain("## Design system");
	});
});
