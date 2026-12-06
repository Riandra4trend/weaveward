import { A, G, pipe, S } from "@mobily/ts-belt";
import { ISO_DAY_LENGTH, SLUG_PART } from "./constants";

export const text = (value: unknown, fallback = ""): string =>
	G.isString(value) ? value : fallback;

export const optionalText = (value: unknown): string | undefined =>
	text(value) || undefined;

export const strings = (value: unknown): string[] =>
	G.isArray(value) ? [...A.filter(value, G.isString)] : [];

export const uniqueTrimmed = (value: unknown): string[] => [
	...A.uniq(A.filter(A.map(strings(value), S.trim), S.isNotEmpty)),
];

export const record = (value: unknown): Record<string, unknown> =>
	G.isObject(value) ? value : {};

export const records = (value: unknown): readonly Record<string, unknown>[] =>
	G.isArray(value) ? A.map(value, record) : [];

export const isoDay = (value: unknown): string => {
	const parsed = value instanceof Date ? value : new Date(text(value));
	return Number.isNaN(parsed.getTime())
		? ""
		: S.slice(parsed.toISOString(), 0, ISO_DAY_LENGTH);
};

export const categorySlug = (value: string): string =>
	pipe(
		value,
		S.toLowerCase,
		S.replaceByRe(SLUG_PART.AMPERSAND, SLUG_PART.AND),
		S.replaceByRe(SLUG_PART.NON_ALPHANUMERIC, SLUG_PART.HYPHEN),
		S.replaceByRe(SLUG_PART.EDGE_HYPHENS, ""),
	);
