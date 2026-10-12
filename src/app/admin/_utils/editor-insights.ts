import { A, pipe, S } from "@mobily/ts-belt";
import { CMS_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import {
	CHECK_THRESHOLD,
	type TEditableArticle,
	WORDS_PER_MINUTE,
} from "../_constants/editor";

export type TEditorCheck = {
	label: string;
	done: boolean;
};

export type TEditorInsights = {
	words: number;
	readMinutes: number;
	seoTitle: string;
	description: string;
	checks: readonly TEditorCheck[];
};

const WHITESPACE = /\s+/;

const INTERNAL_LINK = new RegExp(
	`\\]\\((?:${ROUTE.ARTICLES}|${ROUTE.SERVICES}|${ROUTE.WORK})/`,
);

const wordCount = (text: string): number =>
	pipe(
		S.splitByRe(S.trim(text), WHITESPACE),
		A.filter((word): boolean => Boolean(word)),
		A.length,
	);

const descriptionFits = (description: string): boolean =>
	description.length >= CHECK_THRESHOLD.DESCRIPTION_MIN &&
	description.length <= CHECK_THRESHOLD.DESCRIPTION_MAX;

const editorChecks = (
	form: TEditableArticle,
	words: number,
	description: string,
): readonly TEditorCheck[] => [
	{
		label: CMS_MESSAGE.EDITOR_SIDEBAR.CHECK_TITLE,
		done: S.trim(form.title).length >= CHECK_THRESHOLD.TITLE,
	},
	{
		label: CMS_MESSAGE.EDITOR_SIDEBAR.CHECK_DESCRIPTION,
		done: descriptionFits(description),
	},
	{
		label: CMS_MESSAGE.EDITOR_SIDEBAR.CHECK_LENGTH,
		done: words >= CHECK_THRESHOLD.WORDS,
	},
	{
		label: CMS_MESSAGE.EDITOR_SIDEBAR.CHECK_ALT,
		done:
			!form.thumbnail ||
			S.trim(form.thumbnailAlt).length >= CHECK_THRESHOLD.ALT,
	},
	{
		label: CMS_MESSAGE.EDITOR_SIDEBAR.CHECK_LINK,
		done: INTERNAL_LINK.test(form.bodyMarkdown),
	},
];

export const editorInsights = (form: TEditableArticle): TEditorInsights => {
	const words = wordCount(form.bodyMarkdown);
	const description = form.metaDescription || form.excerpt;
	return {
		words,
		readMinutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
		seoTitle:
			form.metaTitle ||
			form.title ||
			CMS_MESSAGE.EDITOR_SIDEBAR.SEO_TITLE_FALLBACK,
		description,
		checks: editorChecks(form, words, description),
	};
};
