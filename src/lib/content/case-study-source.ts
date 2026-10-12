import "server-only";

import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { A, O } from "@mobily/ts-belt";
import { CONTENT_FOLDER } from "./constants";
import {
	contentDocuments,
	documentSlug,
	type TContentDocument,
} from "./manifest";
import { PRERENDERED_CASE_STUDIES } from "./prerendered";

export type TCaseStudySource = {
	study: TCaseStudyDetail;
	markdown: string;
};

const studySource = (study: TCaseStudyDetail): TCaseStudySource | undefined =>
	O.toUndefined(
		O.map(
			A.find(
				contentDocuments(CONTENT_FOLDER.WORK),
				(document: TContentDocument): boolean =>
					documentSlug(document) === study.slug,
			),
			(document: TContentDocument): TCaseStudySource => ({
				study,
				markdown: document.content,
			}),
		),
	);

export const caseStudySources = (): readonly TCaseStudySource[] =>
	A.filterMap(PRERENDERED_CASE_STUDIES, studySource);
