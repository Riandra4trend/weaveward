import { pipe, S } from "@mobily/ts-belt";
import { PRODUCT_LIMIT } from "@/lib/marketplace/constants";

const DECOMPOSED = "NFKD";
const COMBINING_MARKS = /[\u0300-\u036f]/g;
const NON_SLUG_RUN = /[^a-z0-9]+/g;
const EDGE_HYPHENS = /^-+|-+$/g;
const HYPHEN = "-";

export const slugFromName = (name: string): string =>
	pipe(
		S.replaceByRe(name.normalize(DECOMPOSED), COMBINING_MARKS, ""),
		S.toLowerCase,
		S.replaceByRe(NON_SLUG_RUN, HYPHEN),
		S.replaceByRe(EDGE_HYPHENS, ""),
		S.slice(0, PRODUCT_LIMIT.SLUG_MAX),
	);
