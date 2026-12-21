import { A, S } from "@mobily/ts-belt";
import type { z } from "zod";
import type { TMarketplaceRunResult } from "../database/types";

export type TCountRow = { total: number };

const PLACEHOLDER = "?";
const PLACEHOLDER_SEPARATOR = ", ";
const LIKE_SPECIAL = /[\\%_]/g;
const LIKE_ESCAPE_PREFIX = "\\";
const LIKE_WILDCARD = "%";
const TRUE_FLAG = 1;
const FALSE_FLAG = 0;

export const LIKE_ESCAPE_CLAUSE = "ESCAPE '\\'";

export const newId = (): string => crypto.randomUUID();

export const toFlag = (value: boolean): number =>
	value ? TRUE_FLAG : FALSE_FLAG;

export const fromFlag = (value: number): boolean => value === TRUE_FLAG;

export const changedRows = (result: TMarketplaceRunResult): number =>
	result.meta.changes ?? 0;

export const placeholders = (count: number): string =>
	A.join(A.make(count, PLACEHOLDER), PLACEHOLDER_SEPARATOR);

export const containsPattern = (term: string): string =>
	`${LIKE_WILDCARD}${S.replaceByRe(term, LIKE_SPECIAL, `${LIKE_ESCAPE_PREFIX}$&`)}${LIKE_WILDCARD}`;

export const pageOffset = (page: number, pageSize: number): number =>
	(page - 1) * pageSize;

export const pageCount = (total: number, pageSize: number): number =>
	Math.max(1, Math.ceil(total / pageSize));

export const parseJsonColumn = <T>(
	schema: z.ZodType<T>,
	text: string,
	fallback: T,
): T => {
	try {
		const parsed = schema.safeParse(JSON.parse(text));
		return parsed.success ? parsed.data : fallback;
	} catch {
		return fallback;
	}
};

const UNIQUE_VIOLATION = "UNIQUE constraint failed";

export const isUniqueViolation = (error: unknown): boolean =>
	error instanceof Error && S.includes(error.message, UNIQUE_VIOLATION);
