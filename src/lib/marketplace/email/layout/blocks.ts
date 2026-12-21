export const EMAIL_BLOCK = {
	PARAGRAPH: "paragraph",
	HEADING: "heading",
	BUTTON: "button",
	STEPS: "steps",
	ROWS: "rows",
	LINKS: "links",
	NOTE: "note",
} as const;

export type TEmailRow = {
	label: string;
	detail?: string;
	value: string;
	strong?: boolean;
};

export type TEmailLink = {
	label: string;
	href: string | null;
	action: string;
	note: string;
};

export type TEmailBlock =
	| { kind: typeof EMAIL_BLOCK.PARAGRAPH; text: string }
	| { kind: typeof EMAIL_BLOCK.HEADING; text: string }
	| { kind: typeof EMAIL_BLOCK.BUTTON; label: string; href: string }
	| { kind: typeof EMAIL_BLOCK.STEPS; items: readonly string[] }
	| { kind: typeof EMAIL_BLOCK.ROWS; rows: readonly TEmailRow[] }
	| { kind: typeof EMAIL_BLOCK.LINKS; links: readonly TEmailLink[] }
	| { kind: typeof EMAIL_BLOCK.NOTE; text: string };

export type TEmailDocument = {
	subject: string;
	preheader: string;
	heading: string;
	greeting: string;
	blocks: readonly TEmailBlock[];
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
