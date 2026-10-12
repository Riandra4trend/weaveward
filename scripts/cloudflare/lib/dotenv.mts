import { readFile } from "node:fs/promises";
import { A, D, G, pipe, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";

export type TEnvValues = Readonly<Record<string, string>>;

type TEnvEntry = readonly [string, string];

const UTF8 = "utf8";
const LINE_BREAK = /\r?\n/;
const EXPORT_PREFIX = /^export\s+/;
const KEY_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
const INLINE_COMMENT = /\s+#.*$/;
const COMMENT_MARK = "#";
const ASSIGN = "=";
const SINGLE_QUOTE = "'";
const DOUBLE_QUOTE = '"';
const ESCAPED_DOLLAR = "\\$";
const DOLLAR = "$";
const MISSING_FILE = "ENOENT";
const AFTER_QUOTE = 1;
const EMPTY = "";

const isQuote = (character: string): boolean =>
	character === SINGLE_QUOTE || character === DOUBLE_QUOTE;

const unquote = (raw: string): string => {
	const quote = S.head(raw) ?? EMPTY;
	const closing = isQuote(quote)
		? S.indexOf(S.sliceToEnd(raw, AFTER_QUOTE), quote)
		: undefined;
	return G.isNullable(closing)
		? S.trim(S.replaceByRe(raw, INLINE_COMMENT, EMPTY))
		: S.slice(raw, AFTER_QUOTE, closing + AFTER_QUOTE);
};

const unescapeDollars = (value: string): string =>
	S.replaceAll(value, ESCAPED_DOLLAR, DOLLAR);

const toEntry = (line: string): TEnvEntry | undefined => {
	const body = S.replaceByRe(S.trim(line), EXPORT_PREFIX, EMPTY);
	const split = S.indexOf(body, ASSIGN);
	if (G.isNullable(split) || S.startsWith(body, COMMENT_MARK)) {
		return undefined;
	}
	const key = S.trim(S.slice(body, 0, split));
	const value = unescapeDollars(unquote(S.trim(S.sliceToEnd(body, split + 1))));
	return KEY_PATTERN.test(key) ? [key, value] : undefined;
};

export const parseEnvText = (text: string): TEnvValues =>
	pipe(
		A.filterMap(
			S.splitByRe(text, LINE_BREAK),
			(line: string | null | undefined): TEnvEntry | undefined =>
				G.isNullable(line) ? undefined : toEntry(line),
		),
		D.fromPairs,
	);

const isMissingFile = (error: unknown): boolean =>
	match(error)
		.with({ code: MISSING_FILE }, (): boolean => true)
		.otherwise((): boolean => false);

export const readEnvFile = async (filePath: string): Promise<TEnvValues> => {
	try {
		return parseEnvText(await readFile(filePath, UTF8));
	} catch (error) {
		if (isMissingFile(error)) {
			return {};
		}
		throw error;
	}
};
