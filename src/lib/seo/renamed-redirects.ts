import { A, D, S } from "@mobily/ts-belt";
import type { Redirect } from "next/dist/lib/load-custom-routes";
import {
	RENAMED_PRODUCT_SLUG,
	RENAMED_WORK_SLUG,
} from "../../shared/renamed-slugs";
import {
	MARKDOWN_EXTENSION,
	marketplaceProductPath,
	workPath,
} from "../../shared/routes";

type TSlugRename = readonly [string, string];

const DOT = /\./g;
const ESCAPED_DOT = "\\.";
const ESCAPED_MARKDOWN_EXTENSION = S.replaceByRe(
	MARKDOWN_EXTENSION,
	DOT,
	ESCAPED_DOT,
);

const permanent = (source: string, destination: string): Redirect => ({
	source,
	destination,
	permanent: true,
});

const workRedirects = (rename: TSlugRename): readonly Redirect[] => [
	permanent(workPath(rename[0]), workPath(rename[1])),
	permanent(
		`${workPath(rename[0])}${ESCAPED_MARKDOWN_EXTENSION}`,
		`${workPath(rename[1])}${MARKDOWN_EXTENSION}`,
	),
];

const productRedirect = (rename: TSlugRename): Redirect =>
	permanent(
		marketplaceProductPath(rename[0]),
		marketplaceProductPath(rename[1]),
	);

export const renamedRedirects = (): Redirect[] => [
	...A.flat(A.map(D.toPairs(RENAMED_WORK_SLUG), workRedirects)),
	...A.map(D.toPairs(RENAMED_PRODUCT_SLUG), productRedirect),
];
