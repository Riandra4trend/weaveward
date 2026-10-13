import { A, O, S } from "@mobily/ts-belt";
import { CASE_STUDY_SECTION_KIND, type TCaseStudySectionKind } from "./types";

export const SECTION_HEADING = {
	CHALLENGE: "The challenge",
	BUILT: "What we built",
	BUILT_IMPLEMENTED: "What we implemented",
	BUILT_BY_TEAM: "What the team built",
	APPROACH: "How it works",
	ENGINEERING: "Engineering insights",
	DESIGN: "Design system",
	STAGE: "Current stage",
	STAGE_STATUS: "Project status",
	FIT: "Where this fits",
	FIT_APPROACH: "Where this approach fits",
	FIT_BUSINESS: "How this approach applies to your business",
} as const;

type THeadingKind = readonly [string, TCaseStudySectionKind];

const HEADING_KINDS: readonly THeadingKind[] = [
	[SECTION_HEADING.CHALLENGE, CASE_STUDY_SECTION_KIND.CHALLENGE],
	[SECTION_HEADING.BUILT, CASE_STUDY_SECTION_KIND.BUILT],
	[SECTION_HEADING.BUILT_IMPLEMENTED, CASE_STUDY_SECTION_KIND.BUILT],
	[SECTION_HEADING.BUILT_BY_TEAM, CASE_STUDY_SECTION_KIND.BUILT],
	[SECTION_HEADING.APPROACH, CASE_STUDY_SECTION_KIND.APPROACH],
	[SECTION_HEADING.ENGINEERING, CASE_STUDY_SECTION_KIND.ENGINEERING],
	[SECTION_HEADING.DESIGN, CASE_STUDY_SECTION_KIND.DESIGN],
	[SECTION_HEADING.STAGE, CASE_STUDY_SECTION_KIND.STAGE],
	[SECTION_HEADING.STAGE_STATUS, CASE_STUDY_SECTION_KIND.STAGE],
	[SECTION_HEADING.FIT, CASE_STUDY_SECTION_KIND.FIT],
	[SECTION_HEADING.FIT_APPROACH, CASE_STUDY_SECTION_KIND.FIT],
	[SECTION_HEADING.FIT_BUSINESS, CASE_STUDY_SECTION_KIND.FIT],
];

const WHITESPACE_RUN = /\s+/g;

const SPACE = " ";

const normalizeHeading = (heading: string): string =>
	S.toLowerCase(S.trim(S.replaceByRe(heading, WHITESPACE_RUN, SPACE)));

export const sectionKind = (title: string): TCaseStudySectionKind => {
	const normalized = normalizeHeading(title);
	const known = A.find(
		HEADING_KINDS,
		(entry: THeadingKind): boolean => normalizeHeading(entry[0]) === normalized,
	);
	return O.getWithDefault(
		O.map(known, (entry: THeadingKind): TCaseStudySectionKind => entry[1]),
		CASE_STUDY_SECTION_KIND.OTHER,
	);
};
