import "server-only";

import type { TCaseStudy } from "@/content/types";
import { A, pipe } from "@mobily/ts-belt";
import { RELATED_CASE_STUDY_LIMIT } from "./constants";

const sharedServices = (study: TCaseStudy, candidate: TCaseStudy): number =>
	A.length(
		A.filter(
			candidate.services,
			(service: TCaseStudy["services"][number]): boolean =>
				A.includes(study.services, service),
		),
	);

export const relatedCaseStudies = <TStudy extends TCaseStudy>(
	study: TCaseStudy,
	studies: readonly TStudy[],
	limit: number = RELATED_CASE_STUDY_LIMIT,
): readonly TStudy[] =>
	pipe(
		studies,
		A.filter((candidate: TStudy): boolean => candidate.slug !== study.slug),
		A.sort(
			(first: TStudy, second: TStudy): number =>
				sharedServices(study, second) - sharedServices(study, first),
		),
		A.take(limit),
	);
