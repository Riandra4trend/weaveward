import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillMessage } from "../format";
import { EMAIL_BLOCK } from "../layout/blocks";
import { renderEmail } from "../layout/render";
import type { TEmailContent } from "../types";

export type TAccountEmailInput = {
	name: string;
	actionUrl: string;
};

const COPY = MARKETPLACE_MESSAGE.EMAIL;

export const emailGreeting = (name: string): string =>
	name ? fillMessage(COPY.GREETING_NAMED, { name }) : COPY.GREETING;

export const welcomeEmail = (input: TAccountEmailInput): TEmailContent =>
	renderEmail({
		subject: COPY.WELCOME_SUBJECT,
		preheader: COPY.WELCOME_BODY,
		eyebrow: COPY.EYEBROW_ACCOUNT,
		heading: COPY.WELCOME_HEADING,
		greeting: emailGreeting(input.name),
		blocks: [
			{ kind: EMAIL_BLOCK.PARAGRAPH, text: COPY.WELCOME_BODY },
			{
				kind: EMAIL_BLOCK.BUTTON,
				label: COPY.WELCOME_ACTION,
				href: input.actionUrl,
				fallback: false,
			},
		],
		reason: COPY.REASON_ACCOUNT_CONFIRMED,
	});

export const verifyEmailMessage = (input: TAccountEmailInput): TEmailContent =>
	renderEmail({
		subject: COPY.VERIFY_SUBJECT,
		preheader: COPY.VERIFY_BODY,
		eyebrow: COPY.EYEBROW_SECURITY,
		heading: COPY.VERIFY_HEADING,
		greeting: emailGreeting(input.name),
		blocks: [
			{ kind: EMAIL_BLOCK.PARAGRAPH, text: COPY.VERIFY_BODY },
			{
				kind: EMAIL_BLOCK.BUTTON,
				label: COPY.VERIFY_ACTION,
				href: input.actionUrl,
				fallback: true,
			},
			{
				kind: EMAIL_BLOCK.SECURITY,
				title: COPY.SECURITY_TITLE,
				items: COPY.VERIFY_SECURITY,
			},
		],
		reason: COPY.REASON_ACCOUNT_CREATED,
	});

export const resetPasswordEmail = (input: TAccountEmailInput): TEmailContent =>
	renderEmail({
		subject: COPY.RESET_SUBJECT,
		preheader: COPY.RESET_BODY,
		eyebrow: COPY.EYEBROW_SECURITY,
		heading: COPY.RESET_HEADING,
		greeting: emailGreeting(input.name),
		blocks: [
			{ kind: EMAIL_BLOCK.PARAGRAPH, text: COPY.RESET_BODY },
			{
				kind: EMAIL_BLOCK.BUTTON,
				label: COPY.RESET_ACTION,
				href: input.actionUrl,
				fallback: true,
			},
			{
				kind: EMAIL_BLOCK.SECURITY,
				title: COPY.SECURITY_TITLE,
				items: COPY.RESET_SECURITY,
			},
		],
		reason: COPY.REASON_PASSWORD_RESET,
	});
