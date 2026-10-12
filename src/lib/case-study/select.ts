import { A, O } from "@mobily/ts-belt";
import {
	CASE_STUDY_LINK_KIND,
	CASE_STUDY_SECTION_KIND,
	type TCaseStudyContactLink,
	type TCaseStudyDetail,
	type TCaseStudyLink,
	type TCaseStudySection,
	type TCaseStudySectionKind,
} from "./types";

export const findSection = (
	sections: readonly TCaseStudySection[],
	kind: TCaseStudySectionKind,
): TCaseStudySection | undefined =>
	O.toUndefined(
		A.find(
			sections,
			(section: TCaseStudySection): boolean => section.kind === kind,
		),
	);

export const capabilityCount = (study: TCaseStudyDetail): number =>
	O.getWithDefault(
		O.map(
			findSection(study.sections, CASE_STUDY_SECTION_KIND.BUILT),
			(section: TCaseStudySection): number => A.length(section.items),
		),
		0,
	);

const isContactLink = (link: TCaseStudyLink): link is TCaseStudyContactLink =>
	link.kind === CASE_STUDY_LINK_KIND.CONTACT;

export const contactLink = (
	links: readonly TCaseStudyLink[],
): TCaseStudyContactLink | undefined =>
	O.toUndefined(A.head(A.filter(links, isContactLink)));
