import type { TCaseStudy, TServiceSlug } from "@/content/types";
import { A } from "@mobily/ts-belt";

export const distinctServiceCount = (studies: readonly TCaseStudy[]): number =>
	A.length(
		A.uniq(
			A.flat(
				A.map(
					studies,
					(study: TCaseStudy): readonly TServiceSlug[] => study.services,
				),
			),
		),
	);
