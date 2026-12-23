import { A, S } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillMessage } from "../format";
import { EMAIL_BLOCK, type TEmailBlock } from "../layout/blocks";
import { renderEmail } from "../layout/render";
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
				{ kind: EMAIL_BLOCK.BULLETS, items: notes },
			];
	return renderEmail({
		subject: fillMessage(COPY.UPDATE_SUBJECT, values),
		preheader: COPY.UPDATE_BODY,
		eyebrow: COPY.UPDATE_EYEBROW,
		heading: fillMessage(COPY.UPDATE_HEADING, values),
		greeting: emailGreeting(input.name),
		blocks: [
			{ kind: EMAIL_BLOCK.PARAGRAPH, text: COPY.UPDATE_BODY },
			{
				kind: EMAIL_BLOCK.SUMMARY,
				rows: [
					{ label: COPY.UPDATE_SUMMARY_PRODUCT, value: input.productName },
					{ label: COPY.UPDATE_SUMMARY_VERSION, value: input.version },
				],
			},
			...noteBlocks,
			{
				kind: EMAIL_BLOCK.BUTTON,
				label: COPY.UPDATE_ACTION,
				href: input.actionUrl,
				fallback: false,
			},
		],
		reason: fillMessage(COPY.UPDATE_REASON, values),
	});
};

export const ownerTaskEmail = (input: TOwnerTaskEmailInput): TEmailContent =>
	renderEmail({
		subject: input.subject,
		preheader: input.body,
		eyebrow: COPY.OWNER_EYEBROW,
		heading: input.heading,
		greeting: "",
		blocks: [
			{ kind: EMAIL_BLOCK.PARAGRAPH, text: input.body },
			...(A.isEmpty(input.lines)
				? []
				: [{ kind: EMAIL_BLOCK.BULLETS, items: input.lines } as const]),
			{
				kind: EMAIL_BLOCK.BUTTON,
				label: COPY.OWNER_ACTION,
				href: input.actionUrl,
				fallback: false,
			},
		],
		reason: COPY.OWNER_REASON,
	});
