import "server-only";

import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { A } from "@mobily/ts-belt";
import { toCaseStudy } from "./case-study-entry";
import { CONTENT_FOLDER } from "./constants";
import { contentDocuments } from "./manifest";

const byOrderThenProject = (
	first: TCaseStudyDetail,
	second: TCaseStudyDetail,
): number =>
	first.order - second.order || first.project.localeCompare(second.project);

export const renderCaseStudies = async (): Promise<TCaseStudyDetail[]> => {
	const studies = await Promise.all(
		A.map(contentDocuments(CONTENT_FOLDER.WORK), toCaseStudy),
	);
	return [...A.sort(studies, byOrderThenProject)];
};
