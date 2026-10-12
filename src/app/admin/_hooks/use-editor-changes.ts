import { S } from "@mobily/ts-belt";
import type { Dispatch, RefObject } from "react";
import { CMS_MESSAGE } from "@/messages";
import type { TEditableArticle, TEditorTab } from "../_constants/editor";
import type { TMarkdownSnippet } from "../_constants/markdown";
import { editorSlug } from "../_utils/editor-form";
import { EDITOR_ACTION, type TEditorAction } from "../_utils/editor-state";
import type { TWorkspaceAlerts } from "./use-workspace-alerts";

export type TEditorChanges = {
	edit: (patch: Partial<TEditableArticle>) => void;
	changeTitle: (title: string) => void;
	changeSlug: (slug: string) => void;
	changeTags: (text: string) => void;
	changeTab: (tab: TEditorTab) => void;
	removeImage: () => void;
	insertMarkdown: (snippet: TMarkdownSnippet) => void;
};

export const useEditorChanges = (
	dispatch: Dispatch<TEditorAction>,
	alerts: TWorkspaceAlerts,
	body: string,
	bodyRef: RefObject<HTMLTextAreaElement | null>,
): TEditorChanges => {
	const edit = (patch: Partial<TEditableArticle>): void => {
		dispatch({ type: EDITOR_ACTION.EDIT, patch });
		alerts.clearNotice();
	};
	const insertMarkdown = (snippet: TMarkdownSnippet): void => {
		const textarea = bodyRef.current;
		if (!textarea) {
			return;
		}
		const start = textarea.selectionStart;
		const end = textarea.selectionEnd;
		const selection =
			S.slice(body, start, end) || CMS_MESSAGE.EDITOR.SELECTION_PLACEHOLDER;
		edit({
			bodyMarkdown: `${S.slice(body, 0, start)}${snippet.before}${selection}${snippet.after}${S.sliceToEnd(body, end)}`,
		});
		const caret = start + snippet.before.length;
		window.setTimeout((): void => {
			textarea.focus();
			textarea.setSelectionRange(caret, caret + selection.length);
		}, 0);
	};
	return {
		edit,
		changeTitle: (title): void => {
			dispatch({ type: EDITOR_ACTION.TITLE, title });
			alerts.clearNotice();
		},
		changeSlug: (slug): void => {
			dispatch({ type: EDITOR_ACTION.SLUG, slug: editorSlug(slug) });
			alerts.clearNotice();
		},
		changeTags: (text): void => {
			dispatch({ type: EDITOR_ACTION.TAGS, text });
			alerts.clearNotice();
		},
		changeTab: (tab): void => dispatch({ type: EDITOR_ACTION.TAB, tab }),
		removeImage: (): void => edit({ thumbnail: "", thumbnailAlt: "" }),
		insertMarkdown,
	};
};
