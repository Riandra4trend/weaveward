import { A, S } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillMessage } from "../format";
import { EMAIL_BLOCK, type TEmailBlock } from "../layout/blocks";
import { renderEmail } from "../layout/text";
import type { TEmailContent } from "../types";
import { emailGreeting } from "./account";

export type TProductUpdateEmailInput = {
	name: string;
	productName: string;
	version: string;
	notes: string;
	actionUrl: string;
};

export type TOwnerTaskEmailInput = {
	subject: string;
	heading: string;
	body: string;
	lines: readonly string[];
	actionUrl: string;
};

const COPY = MARKETPLACE_MESSAGE.EMAIL_DELIVERY;
const NOTES_SEPARATOR = /\r?\n+/;

export const productUpdateEmail = (
	input: TProductUpdateEmailInput,
): TEmailContent => {
	const values = { product: input.productName, version: input.version };
	const notes = A.filter(
		A.map(S.splitByRe(input.notes, NOTES_SEPARATOR), (line): string =>
			S.trim(line ?? ""),
		),
		S.isNotEmpty,
	);
	const noteBlocks: readonly TEmailBlock[] = A.isEmpty(notes)
		? []
		: [
				{ kind: EMAIL_BLOCK.HEADING, text: COPY.UPDATE_NOTES_HEADING },
				...A.map(
					notes,
					(line: string): TEmailBlock => ({
						kind: EMAIL_BLOCK.PARAGRAPH,
						text: line,
					}),
				),
			];
	return renderEmail({
		subject: fillMessage(COPY.UPDATE_SUBJECT, values),
		preheader: fillMessage(COPY.UPDATE_BODY, values),
		heading: fillMessage(COPY.UPDATE_HEADING, values),
		greeting: emailGreeting(input.name),
		blocks: [
			{
				kind: EMAIL_BLOCK.PARAGRAPH,
				text: fillMessage(COPY.UPDATE_BODY, values),
			},
			...noteBlocks,
			{
				kind: EMAIL_BLOCK.BUTTON,
				label: COPY.UPDATE_ACTION,
				href: input.actionUrl,
			},
			{ kind: EMAIL_BLOCK.NOTE, text: COPY.UPDATE_UNSUBSCRIBE },
		],
	});
};

export const ownerTaskEmail = (input: TOwnerTaskEmailInput): TEmailContent =>
	renderEmail({
		subject: input.subject,
		preheader: input.body,
		heading: input.heading,
		greeting: MARKETPLACE_MESSAGE.EMAIL.GREETING,
		blocks: [
			{ kind: EMAIL_BLOCK.PARAGRAPH, text: input.body },
			...(A.isEmpty(input.lines)
				? []
				: [{ kind: EMAIL_BLOCK.STEPS, items: input.lines } as const]),
			{
				kind: EMAIL_BLOCK.BUTTON,
				label: COPY.OWNER_ACTION,
				href: input.actionUrl,
			},
		],
	});
