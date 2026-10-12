import { S } from "@mobily/ts-belt";
import { CMS_API_ROUTE, cmsArticleApiPath } from "@/lib/cms/api-route";
import {
	CMS_ARTICLE_STATUS,
	type TCmsArticleStatus,
} from "@/lib/cms/constants";
import type { TCmsArticle } from "@/lib/cms/types";
import { CMS_MESSAGE } from "@/messages";
import type { TEditableArticle } from "../_constants/editor";
import { selectionMatches } from "./editor-form";
import type { TEditorState } from "./editor-state";
import { fillMessage } from "./fill-message";

export type TSavePayload = TEditableArticle & {
	status: TCmsArticleStatus;
	version?: number;
};

const hasRequiredFields = (form: TEditableArticle): boolean =>
	S.isNotEmpty(S.trim(form.title)) &&
	S.isNotEmpty(S.trim(form.slug)) &&
	S.isNotEmpty(S.trim(form.excerpt)) &&
	S.isNotEmpty(S.trim(form.bodyMarkdown));

export const saveBlocker = (
	selected: string | null,
	state: TEditorState,
	status: TCmsArticleStatus,
): string | null => {
	if (
		!selected ||
		state.loading ||
		!selectionMatches(selected, state.article)
	) {
		return CMS_MESSAGE.EDITOR.WAIT_FOR_LOAD;
	}
	if (!hasRequiredFields(state.form)) {
		return CMS_MESSAGE.EDITOR.REQUIRED_FIELDS;
	}
	if (
		status === CMS_ARTICLE_STATUS.PUBLISHED &&
		state.form.thumbnail &&
		S.isEmpty(S.trim(state.form.thumbnailAlt))
	) {
		return CMS_MESSAGE.EDITOR.ALT_BEFORE_PUBLISH;
	}
	return null;
};

export const savePayload = (
	form: TEditableArticle,
	status: TCmsArticleStatus,
	existing: TCmsArticle | null,
): TSavePayload => ({
	...form,
	status,
	...(existing ? { version: existing.version } : {}),
});

export const saveTarget = (existing: TCmsArticle | null): string =>
	existing ? cmsArticleApiPath(existing.id) : CMS_API_ROUTE.ARTICLES;

export const deleteConfirmation = (title: string): string =>
	fillMessage(CMS_MESSAGE.EDITOR.DELETE_CONFIRM, { title });
