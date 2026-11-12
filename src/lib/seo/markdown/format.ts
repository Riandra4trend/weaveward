import { A, O, type Option, S } from "@mobily/ts-belt";

const MARKDOWN = {
	HEADING_MARK: "#",
	SPACE: " ",
	BULLET: "- ",
	QUOTE: "> ",
	STRONG: "**",
	NEWLINE: "\n",
	BLANK_LINE: "\n\n",
	FACT_SEPARATOR: ": ",
	LIST_SEPARATOR: ", ",
	ORDERED_SUFFIX: ". ",
	MAILTO: "mailto:",
	EMPTY: "",
} as const;

const MAX_HEADING_LEVEL = 6;
const FIRST_ORDINAL = 1;
const LINE_BREAKS = /\r\n?/g;
const WHITESPACE_RUN = /\s+/g;
const LINK_LABEL_BRACKETS = /[[\]]/g;
const ESCAPED_BRACKET = "\\$&";
const HEADING_HASHES = /^#{1,6}(?=[ \t])/gm;
export const FENCED_BLOCK =
	/(^(?:```|~~~)[^\n]*\n[\s\S]*?^(?:```|~~~)[ \t]*$)/m;
const EVEN = 2;
const CLOSING_FULL_STOP = /(?<!\.)\.$/;

export const normalizeNewlines = (text: string): string =>
	S.replaceByRe(text, LINE_BREAKS, MARKDOWN.NEWLINE);

export const inline = (text: string): string =>
	S.trim(S.replaceByRe(text, WHITESPACE_RUN, MARKDOWN.SPACE));

const hashes = (level: number): string =>
	S.repeat(MARKDOWN.HEADING_MARK, Math.min(level, MAX_HEADING_LEVEL));

export const heading = (level: number, text: string): string =>
	`${hashes(level)}${MARKDOWN.SPACE}${inline(text)}`;

export const quote = (text: string): string =>
	`${MARKDOWN.QUOTE}${inline(text)}`;

export const strong = (text: string): string =>
	`${MARKDOWN.STRONG}${inline(text)}${MARKDOWN.STRONG}`;

export const link = (label: string, url: string): string =>
	`[${S.replaceByRe(inline(label), LINK_LABEL_BRACKETS, ESCAPED_BRACKET)}](${url})`;

export const mailLink = (email: string): string =>
	link(email, `${MARKDOWN.MAILTO}${email}`);

export const linkWithNote = (
	label: string,
	url: string,
	note: string,
): string => {
	const text = inline(note);
	return S.isEmpty(text)
		? link(label, url)
		: `${link(label, url)}${MARKDOWN.FACT_SEPARATOR}${text}`;
};

export const labelled = (label: string, value: string): string =>
	`${label}${MARKDOWN.FACT_SEPARATOR}${value}`;

export const commaList = (items: readonly string[]): string =>
	A.join(items, MARKDOWN.LIST_SEPARATOR);

export const listItem = (item: string): string =>
	S.replaceByRe(S.trim(item), CLOSING_FULL_STOP, MARKDOWN.EMPTY);

export const bulletList = (items: readonly string[]): string =>
	A.join(
		A.map(
			items,
			(item: string): string => `${MARKDOWN.BULLET}${listItem(item)}`,
		),
		MARKDOWN.NEWLINE,
	);

export const orderedList = (items: readonly string[]): string =>
	A.join(
		A.mapWithIndex(
			items,
			(index: number, item: string): string =>
				`${index + FIRST_ORDINAL}${MARKDOWN.ORDERED_SUFFIX}${listItem(item)}`,
		),
		MARKDOWN.NEWLINE,
	);

export const blocks = (parts: readonly string[]): string =>
	A.join(
		A.filter(
			A.map(parts, (part: string): string => S.trim(part)),
			S.isNotEmpty,
		),
		MARKDOWN.BLANK_LINE,
	);

const shiftOutsideFences = (text: string, offset: number): string =>
	text.replace(HEADING_HASHES, (found: string): string =>
		hashes(found.length + offset),
	);

export const shiftHeadings = (markdown: string, offset: number): string =>
	offset <= 0
		? markdown
		: A.join(
				A.mapWithIndex(
					S.splitByRe(markdown, FENCED_BLOCK),
					(index: number, part: Option<string>): string => {
						const text = O.getWithDefault(part, MARKDOWN.EMPTY);
						return index % EVEN === 0 ? shiftOutsideFences(text, offset) : text;
					},
				),
				MARKDOWN.EMPTY,
			);
