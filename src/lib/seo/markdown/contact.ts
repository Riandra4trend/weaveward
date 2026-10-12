import {
	CONTACT_CHANNELS,
	formattedAddress,
	site,
	type TContactChannelInfo,
	whatsappLink,
} from "@/content/site";
import { CONTACT_MESSAGE, SEO_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import type { TMarkdownDocument } from "./document";
import {
	blocks,
	bulletList,
	heading,
	inline,
	labelled,
	mailLink,
	orderedList,
	strong,
} from "./format";
import { SECTION_LEVEL } from "./sections";

const SPACE = " ";
const EMPTY = "";
const FULL_STOP = ".";

const channelLine = (channel: TContactChannelInfo): string =>
	`${labelled(strong(channel.label), mailLink(channel.email))}${FULL_STOP}${SPACE}${channel.description}`;

const nextStep = (title: string, body: string): string =>
	`${strong(title)}${SPACE}${body}`;

export const contactMarkdown = (): TMarkdownDocument => ({
	path: ROUTE.CONTACT,
	title: CONTACT_MESSAGE.META_TITLE,
	summary: CONTACT_MESSAGE.META_DESCRIPTION,
	lead: [inline(CONTACT_MESSAGE.HERO_TITLE), CONTACT_MESSAGE.HERO_DESCRIPTION],
	facts: [
		{
			label: CONTACT_MESSAGE.OFFICE_HOURS,
			value: site.contactDefaults.officeHours,
		},
		{ label: SEO_MESSAGE.MARKDOWN.FACT_ADDRESS, value: formattedAddress() },
		{
			label: SEO_MESSAGE.MARKDOWN.FACT_WHATSAPP,
			value: whatsappLink(site.contactDefaults.whatsapp) ?? EMPTY,
		},
	],
	body: blocks([
		heading(SECTION_LEVEL, CONTACT_MESSAGE.CHANNELS_TITLE),
		CONTACT_MESSAGE.CHANNELS_DESCRIPTION,
		bulletList(A.map(CONTACT_CHANNELS, channelLine)),
		heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_NEXT_STEPS),
		orderedList([
			nextStep(
				CONTACT_MESSAGE.STEP_UNDERSTAND_TITLE,
				CONTACT_MESSAGE.STEP_UNDERSTAND_BODY,
			),
			nextStep(
				CONTACT_MESSAGE.STEP_APPROACH_TITLE,
				CONTACT_MESSAGE.STEP_APPROACH_BODY,
			),
			nextStep(
				CONTACT_MESSAGE.STEP_WAY_FORWARD_TITLE,
				CONTACT_MESSAGE.STEP_WAY_FORWARD_BODY,
			),
		]),
		heading(SECTION_LEVEL, SEO_MESSAGE.MARKDOWN.HEADING_ENQUIRY),
		CONTACT_MESSAGE.FORM_DESCRIPTION,
		SEO_MESSAGE.MARKDOWN.ENQUIRY_NOTE,
	]),
});
