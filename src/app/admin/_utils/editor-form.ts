import { A, D, pipe, S } from "@mobily/ts-belt";
import type { TCmsArticle } from "@/lib/cms/types";
import {
	EDITABLE_KEYS,
	MAX_EDITOR_TAGS,
	MAX_SLUG_LENGTH,
	NEW_ARTICLE,
	TAG_JOINER,
	TAG_SEPARATOR,
	type TEditableArticle,
} from "../_constants/editor";

const DECOMPOSED = "NFKD";
const COMBINING_MARKS = /[̀-ͯ]/g;
const NON_ALPHANUMERIC = /[^a-z0-9]+/g;
const EDGE_DASHES = /^-|-$/g;
const SLUG_SEPARATOR = "-";

export const editableArticle = (article: TCmsArticle): TEditableArticle =>
	D.selectKeys(article, EDITABLE_KEYS);

export const articleTagText = (article: TCmsArticle): string =>
	A.join(article.tags, TAG_JOINER);

export const editorSlug = (text: string): string =>
	pipe(
		S.toLowerCase(text).normalize(DECOMPOSED),
		S.replaceByRe(COMBINING_MARKS, ""),
		S.replaceByRe(NON_ALPHANUMERIC, SLUG_SEPARATOR),
		S.replaceByRe(EDGE_DASHES, ""),
		S.slice(0, MAX_SLUG_LENGTH),
	);

export const parseTags = (text: string): string[] => [
	...pipe(
		S.split(text, TAG_SEPARATOR),
		A.map(S.trim),
		A.filter(S.isNotEmpty),
		A.take(MAX_EDITOR_TAGS),
	),
];

export const isBlankSelection = (
	selected: string | null,
): selected is null | "" | typeof NEW_ARTICLE =>
	!selected || selected === NEW_ARTICLE;

export const selectionMatches = (
	selected: string | null,
	article: TCmsArticle | null,
): boolean =>
	selected === NEW_ARTICLE
		? article === null
		: Boolean(article && article.id === selected);
