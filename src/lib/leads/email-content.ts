import "server-only";
import { A, S } from "@mobily/ts-belt";
import { LEAD_MESSAGE } from "@/messages";
import type { TStoredLead } from "./schema";

export const EMAIL_RECIPIENT = {
	TEAM: "team",
	VISITOR: "visitor",
} as const;

export type TEmailRecipient =
	(typeof EMAIL_RECIPIENT)[keyof typeof EMAIL_RECIPIENT];

export type TEmailMessage = {
	to: string;
	subject: string;
	text: string;
	reply_to?: string;
};

export type TLeadEmail = {
	recipient: TEmailRecipient;
	message: TEmailMessage;
};

const LINE_BREAK = "\n";
const BLANK_LINE = "";

const orNotProvided = (value: string): string =>
	S.isEmpty(value) ? LEAD_MESSAGE.EMAIL_NOT_PROVIDED : value;

const teamText = (lead: TStoredLead): string =>
	A.join(
		[
			`${LEAD_MESSAGE.EMAIL_REFERENCE_LABEL} ${lead.id}`,
			`${LEAD_MESSAGE.EMAIL_NAME_LABEL} ${lead.name}`,
			`${LEAD_MESSAGE.EMAIL_COMPANY_LABEL} ${orNotProvided(lead.company)}`,
			`${LEAD_MESSAGE.EMAIL_ADDRESS_LABEL} ${lead.email}`,
			`${LEAD_MESSAGE.EMAIL_WHATSAPP_LABEL} ${lead.whatsapp}`,
			`${LEAD_MESSAGE.EMAIL_SERVICE_LABEL} ${lead.service}`,
			`${LEAD_MESSAGE.EMAIL_BUDGET_LABEL} ${orNotProvided(lead.budget)}`,
			BLANK_LINE,
			lead.message,
			BLANK_LINE,
			`${LEAD_MESSAGE.EMAIL_SOURCE_LABEL} ${lead.source}`,
		],
		LINE_BREAK,
	);

const visitorText = (lead: TStoredLead): string =>
	A.join(
		[
			`${LEAD_MESSAGE.EMAIL_GREETING} ${lead.name},`,
			BLANK_LINE,
			LEAD_MESSAGE.EMAIL_VISITOR_THANKS,
			BLANK_LINE,
			`${LEAD_MESSAGE.EMAIL_VISITOR_REFERENCE_LABEL} ${lead.id}`,
			`${LEAD_MESSAGE.EMAIL_SERVICE_LABEL} ${lead.service}`,
			BLANK_LINE,
			LEAD_MESSAGE.EMAIL_SIGNATURE,
		],
		LINE_BREAK,
	);

export const leadEmails = (
	lead: TStoredLead,
	teamAddress: string,
): readonly TLeadEmail[] => [
	{
		recipient: EMAIL_RECIPIENT.TEAM,
		message: {
			to: teamAddress,
			reply_to: lead.email,
			subject: LEAD_MESSAGE.EMAIL_TEAM_SUBJECT,
			text: teamText(lead),
		},
	},
	{
		recipient: EMAIL_RECIPIENT.VISITOR,
		message: {
			to: lead.email,
			subject: LEAD_MESSAGE.EMAIL_VISITOR_SUBJECT,
			text: visitorText(lead),
		},
	},
];
