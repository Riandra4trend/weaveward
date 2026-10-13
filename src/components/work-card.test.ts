import { CASE_STUDY_STATUSES, type TCaseStudyStatus } from "@/content/types";
import { prerenderedConceptStudy } from "@/lib/case-study/concept-study.fixture";
import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it } from "vitest";
import { WorkCard } from "./work-card";

let study: TCaseStudyDetail;

beforeAll(async (): Promise<void> => {
	study = await prerenderedConceptStudy();
});

const cardMarkup = (status: TCaseStudyStatus): string =>
	renderToStaticMarkup(
		createElement(WorkCard, { study: { ...study, status } }),
	);

describe("WorkCard", (): void => {
	it.each([...CASE_STUDY_STATUSES])(
		"labels a %s study by its industry and never by its status",
		(status: TCaseStudyStatus): void => {
			const markup = cardMarkup(status);
			expect(markup).toBe(cardMarkup(study.status));
			expect(markup).toContain(`>${study.industry}</span>`);
			expect(markup).not.toContain(`>${status}<`);
			expect(markup).not.toContain("status-badge");
		},
	);
});
