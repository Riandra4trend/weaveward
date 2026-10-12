import { A, pipe } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL } from "@/content/site";
import { privacyPolicy } from "./privacy";
import { termsOfUse } from "./terms";
import {
	LEGAL_SEGMENT_KIND,
	type TLegalEmailSegment,
	type TLegalLinkSegment,
	type TLegalParagraph,
	type TLegalPolicy,
	type TLegalSection,
	type TLegalSegment,
} from "./types";

const EM_DASH_CODE_POINT = 0x2014;

const EM_DASH = String.fromCodePoint(EM_DASH_CODE_POINT);

const POLICIES: readonly TLegalPolicy[] = [privacyPolicy, termsOfUse];

const segments = (policy: TLegalPolicy): readonly TLegalSegment[] =>
	pipe(
		policy.sections,
		A.map(
			(section: TLegalSection): readonly TLegalParagraph[] =>
				section.paragraphs,
		),
		A.flat,
		A.flat,
	);

const segmentText = (segment: TLegalSegment): string =>
	match(segment)
		.with(P.string, (text: string): string => text)
		.with(
			{ kind: LEGAL_SEGMENT_KIND.LINK },
			(link: TLegalLinkSegment): string => link.label,
		)
		.with(
			{ kind: LEGAL_SEGMENT_KIND.EMAIL },
			(email: TLegalEmailSegment): string => email.address,
		)
		.exhaustive();

const emailAddress = (segment: TLegalSegment): string | undefined =>
	match(segment)
		.with(
			{ kind: LEGAL_SEGMENT_KIND.EMAIL },
			(email: TLegalEmailSegment): string => email.address,
		)
		.otherwise((): undefined => undefined);

describe("legal policies", (): void => {
	it("gives the business address for contact and the support address for data requests", (): void => {
		expect(A.filterMap(segments(privacyPolicy), emailAddress)).toEqual([
			CONTACT_EMAIL.BUSINESS,
			CONTACT_EMAIL.SUPPORT,
		]);
	});

	it("gives every section a heading and non-empty paragraphs", (): void => {
		A.forEach(POLICIES, (policy: TLegalPolicy): void => {
			A.forEach(policy.sections, (section: TLegalSection): void => {
				expect(section.heading).not.toBe("");
				expect(A.isNotEmpty(section.paragraphs)).toBe(true);
				expect(A.every(section.paragraphs, A.isNotEmpty)).toBe(true);
			});
		});
	});

	it("never uses an em dash", (): void => {
		A.forEach(POLICIES, (policy: TLegalPolicy): void => {
			A.forEach(segments(policy), (segment: TLegalSegment): void => {
				expect(segmentText(segment)).not.toContain(EM_DASH);
			});
		});
	});
});
