import { A, pipe } from "@mobily/ts-belt";
import type { TCaseStudy, TIndustry } from "@/content/types";
import { getCaseStudies } from "@/lib/content";

const STUDY_LIMIT = 3;

export const loadIndustryStudies = async (
	industry: TIndustry,
): Promise<readonly TCaseStudy[]> =>
	pipe(
		await getCaseStudies(),
		A.filter(
			(study: TCaseStudy): boolean => study.industrySlug === industry.slug,
		),
		A.take(STUDY_LIMIT),
	);
