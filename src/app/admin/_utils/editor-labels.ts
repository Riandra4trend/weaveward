import { match } from "ts-pattern";
import { CMS_MESSAGE } from "@/messages";
import { formatAdminDate } from "./admin-format";
import type { TEditorState } from "./editor-state";
import { fillMessage } from "./fill-message";

export type TEditorActivity = {
	pending: boolean;
	uploading: boolean;
};

export type TEditorLabels = {
	heading: string;
	status: string;
	save: string;
	upload: string;
	publishingHelp: string;
};

const statusLine = (state: TEditorState): string =>
	match({ dirty: state.dirty, article: state.article })
		.with({ dirty: true }, (): string => CMS_MESSAGE.EDITOR.UNSAVED)
		.with({ article: null }, (): string => CMS_MESSAGE.EDITOR.CREATE_HINT)
		.otherwise((value): string =>
			fillMessage(CMS_MESSAGE.EDITOR.LAST_SAVED, {
				date: formatAdminDate(value.article?.updatedAt ?? ""),
			}),
		);

const saveLabel = (pending: boolean, published: boolean): string =>
	match({ pending, published })
		.with({ pending: true }, (): string => CMS_MESSAGE.EDITOR.SAVING)
		.with({ published: true }, (): string => CMS_MESSAGE.EDITOR.SAVE_CHANGES)
		.otherwise((): string => CMS_MESSAGE.EDITOR.SAVE_DRAFT);

const uploadLabel = (state: TEditorState, uploading: boolean): string =>
	match({ uploading, thumbnail: Boolean(state.form.thumbnail) })
		.with(
			{ uploading: true },
			(): string => CMS_MESSAGE.EDITOR_SIDEBAR.UPLOADING,
		)
		.with(
			{ thumbnail: true },
			(): string => CMS_MESSAGE.EDITOR_SIDEBAR.REPLACE_IMAGE,
		)
		.otherwise((): string => CMS_MESSAGE.EDITOR_SIDEBAR.UPLOAD_IMAGE);

const publishingHelp = (state: TEditorState, published: boolean): string =>
	published && state.article
		? fillMessage(CMS_MESSAGE.EDITOR_SIDEBAR.PUBLISHED_HELP, {
				date: formatAdminDate(state.article.publishedAt || state.article.date),
			})
		: CMS_MESSAGE.EDITOR_SIDEBAR.DRAFT_HELP;

export const editorLabels = (
	state: TEditorState,
	activity: TEditorActivity,
	published: boolean,
): TEditorLabels => ({
	heading: state.article
		? CMS_MESSAGE.EDITOR.EDIT_TITLE
		: CMS_MESSAGE.EDITOR.CREATE_TITLE,
	status: statusLine(state),
	save: saveLabel(activity.pending, published),
	upload: uploadLabel(state, activity.uploading),
	publishingHelp: publishingHelp(state, published),
});
