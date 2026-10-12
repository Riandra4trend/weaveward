import type { TContactEmail } from "@/content/site";
import type { TRoute } from "@/shared/routes";

export const LEGAL_SEGMENT_KIND = {
	LINK: "link",
	EMAIL: "email",
} as const;

export type TLegalLinkSegment = {
	kind: typeof LEGAL_SEGMENT_KIND.LINK;
	label: string;
	href: TRoute;
};

export type TLegalEmailSegment = {
	kind: typeof LEGAL_SEGMENT_KIND.EMAIL;
	address: TContactEmail;
};

export type TLegalSegment = string | TLegalLinkSegment | TLegalEmailSegment;

export type TLegalParagraph = readonly TLegalSegment[];

export type TLegalSection = {
	heading: string;
	paragraphs: readonly TLegalParagraph[];
};

export type TLegalPolicy = {
	updated: string;
	sections: readonly TLegalSection[];
};
