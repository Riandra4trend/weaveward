export const EMAIL_BLOCK = {
	PARAGRAPH: "paragraph",
	HEADING: "heading",
	BUTTON: "button",
	STEPS: "steps",
	BULLETS: "bullets",
	SUMMARY: "summary",
	RECEIPT: "receipt",
	FILES: "files",
	SECURITY: "security",
	NOTE: "note",
} as const;

export type TEmailSummaryRow = {
	label: string;
	value: string;
};

export type TEmailReceiptLine = {
	label: string;
	detail: string;
	amount: string;
};

export type TEmailTotal = {
	label: string;
	amount: string;
	strong: boolean;
};

export type TEmailFile = {
	title: string;
	detail: string;
	note: string;
	href: string | null;
	action: string;
};

export type TEmailBlock =
	| { kind: typeof EMAIL_BLOCK.PARAGRAPH; text: string }
	| { kind: typeof EMAIL_BLOCK.HEADING; text: string }
	| { kind: typeof EMAIL_BLOCK.STEPS; items: readonly string[] }
	| { kind: typeof EMAIL_BLOCK.BULLETS; items: readonly string[] }
	| {
			kind: typeof EMAIL_BLOCK.BUTTON;
			label: string;
			href: string;
			fallback: boolean;
	  }
	| { kind: typeof EMAIL_BLOCK.SUMMARY; rows: readonly TEmailSummaryRow[] }
	| {
			kind: typeof EMAIL_BLOCK.RECEIPT;
			heading: string;
			amountHeading: string;
			lines: readonly TEmailReceiptLine[];
			totals: readonly TEmailTotal[];
	  }
	| { kind: typeof EMAIL_BLOCK.FILES; files: readonly TEmailFile[] }
	| {
			kind: typeof EMAIL_BLOCK.SECURITY;
			title: string;
			items: readonly string[];
	  }
	| { kind: typeof EMAIL_BLOCK.NOTE; text: string };

export type TEmailDocument = {
	subject: string;
	preheader: string;
	eyebrow: string;
	heading: string;
	greeting: string;
	blocks: readonly TEmailBlock[];
	reason: string;
};

const HTML_ESCAPES: Readonly<Record<string, string>> = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
	"'": "&#39;",
};

const HTML_SPECIAL = /[&<>"']/g;

export const escapeHtml = (value: string): string =>
	value.replace(
		HTML_SPECIAL,
		(character: string): string => HTML_ESCAPES[character] ?? character,
	);
