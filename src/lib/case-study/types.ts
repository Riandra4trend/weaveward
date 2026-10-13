import type { TCaseStudy, TIndustrySlug, TServiceSlug } from "@/content/types";

export const CASE_STUDY_SECTION_KIND = {
	CHALLENGE: "challenge",
	BUILT: "built",
	APPROACH: "approach",
	ENGINEERING: "engineering",
	DESIGN: "design",
	STAGE: "stage",
	FIT: "fit",
	OTHER: "other",
} as const;

export type TCaseStudySectionKind =
	(typeof CASE_STUDY_SECTION_KIND)[keyof typeof CASE_STUDY_SECTION_KIND];

export const CASE_STUDY_LINK_KIND = {
	SERVICE: "service",
	INDUSTRY: "industry",
	CONTACT: "contact",
} as const;

export type TCaseStudyLinkKind =
	(typeof CASE_STUDY_LINK_KIND)[keyof typeof CASE_STUDY_LINK_KIND];

export const GALLERY_LAYOUT = {
	PORTRAIT: "portrait",
	LANDSCAPE: "landscape",
} as const;

export type TGalleryLayout =
	(typeof GALLERY_LAYOUT)[keyof typeof GALLERY_LAYOUT];

export type TCaseStudyItem = {
	title: string;
	html: string;
};

export type TCaseStudyStep = {
	id: string;
	title: string;
	html: string;
	text: string;
};

type TLinkTarget = {
	href: string;
	label: string;
};

export type TCaseStudyServiceLink = TLinkTarget & {
	kind: typeof CASE_STUDY_LINK_KIND.SERVICE;
	slug: TServiceSlug;
};

export type TCaseStudyIndustryLink = TLinkTarget & {
	kind: typeof CASE_STUDY_LINK_KIND.INDUSTRY;
	slug: TIndustrySlug;
};

export type TCaseStudyContactLink = TLinkTarget & {
	kind: typeof CASE_STUDY_LINK_KIND.CONTACT;
};

export type TCaseStudyLink =
	| TCaseStudyServiceLink
	| TCaseStudyIndustryLink
	| TCaseStudyContactLink;

export type TCaseStudyStatement = {
	first: string;
	rest: string;
};

export type TCaseStudySection = {
	kind: TCaseStudySectionKind;
	id: string;
	title: string;
	lead: string;
	statement?: TCaseStudyStatement;
	blocks: readonly string[];
	items: readonly TCaseStudyItem[];
	steps: readonly TCaseStudyStep[];
	links: readonly TCaseStudyLink[];
};

export type TCaseStudyDetail = TCaseStudy & {
	sections: readonly TCaseStudySection[];
	galleryIntro?: string;
	galleryLayout: TGalleryLayout;
};
