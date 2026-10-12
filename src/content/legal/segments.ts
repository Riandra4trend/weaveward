import type { TContactEmail } from "@/content/site";
import type { TRoute } from "@/shared/routes";
import {
	LEGAL_SEGMENT_KIND,
	type TLegalEmailSegment,
	type TLegalLinkSegment,
} from "./types";

export const legalLink = (label: string, href: TRoute): TLegalLinkSegment => ({
	kind: LEGAL_SEGMENT_KIND.LINK,
	label,
	href,
});

export const legalEmail = (address: TContactEmail): TLegalEmailSegment => ({
	kind: LEGAL_SEGMENT_KIND.EMAIL,
	address,
});
