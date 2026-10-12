import "server-only";

import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { A, O } from "@mobily/ts-belt";
import { PRERENDERED_CASE_STUDIES } from "./prerendered";

export const getCaseStudies = async (): Promise<TCaseStudyDetail[]> => [
	...PRERENDERED_CASE_STUDIES,
];

export const getCaseStudy = async (
	slug: string,
): Promise<TCaseStudyDetail | undefined> =>
	O.toUndefined(
		A.find(
			PRERENDERED_CASE_STUDIES,
			(study: TCaseStudyDetail): boolean => study.slug === slug,
		),
	);
