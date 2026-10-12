import { privacyPolicy } from "@/content/legal/privacy";
import { termsOfUse } from "@/content/legal/terms";
import {
	LEGAL_SEGMENT_KIND,
	type TLegalParagraph,
	type TLegalPolicy,
	type TLegalSection,
	type TLegalSegment,
} from "@/content/legal/types";
import { absoluteUrl } from "@/content/site";
import { LEGAL_MESSAGE, SEO_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import type { TMarkdownDocument } from "./document";
import { blocks, heading, link, mailLink } from "./format";
import { SECTION_LEVEL } from "./sections";

type TLegalTwinInput = {
	path: string;
	title: string;
	description: string;
	intro: string;
	policy: TLegalPolicy;
};

const EMPTY = "";

const segmentText = (segment: TLegalSegment): string =>
	match(segment)
		.with(P.string, (text: string): string => text)
		.with(
			{ kind: LEGAL_SEGMENT_KIND.LINK },
			(linked): string => link(linked.label, absoluteUrl(linked.href)),
		)
		.with(
			{ kind: LEGAL_SEGMENT_KIND.EMAIL },
			(email): string => mailLink(email.address),
		)
		.exhaustive();

const paragraphText = (paragraph: TLegalParagraph): string =>
	A.join(A.map(paragraph, segmentText), EMPTY);

const sectionBlock = (section: TLegalSection): string =>
	blocks([
		heading(SECTION_LEVEL, section.heading),
		...A.map(section.paragraphs, paragraphText),
	]);

const legalMarkdown = (input: TLegalTwinInput): TMarkdownDocument => ({
	path: input.path,
	title: input.title,
	summary: input.description,
	lead: [input.intro, LEGAL_MESSAGE.DRAFT_NOTE],
	facts: [
		{
			label: SEO_MESSAGE.MARKDOWN.FACT_LAST_UPDATED,
			value: input.policy.updated,
		},
	],
	body: blocks(A.map(input.policy.sections, sectionBlock)),
});

export const privacyMarkdown = (): TMarkdownDocument =>
	legalMarkdown({
		path: ROUTE.PRIVACY,
		title: LEGAL_MESSAGE.PRIVACY_TITLE,
		description: LEGAL_MESSAGE.PRIVACY_DESCRIPTION,
		intro: LEGAL_MESSAGE.PRIVACY_INTRO,
		policy: privacyPolicy,
	});

export const termsMarkdown = (): TMarkdownDocument =>
	legalMarkdown({
		path: ROUTE.TERMS,
		title: LEGAL_MESSAGE.TERMS_TITLE,
		description: LEGAL_MESSAGE.TERMS_DESCRIPTION,
		intro: LEGAL_MESSAGE.TERMS_INTRO,
		policy: termsOfUse,
	});
