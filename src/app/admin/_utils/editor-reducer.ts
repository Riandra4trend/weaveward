import { match } from "ts-pattern";
import type { TCmsArticle } from "@/lib/cms/types";
import { EDITOR_TAB, type TEditableArticle } from "../_constants/editor";
import {
	articleTagText,
	editableArticle,
	editorSlug,
	parseTags,
} from "./editor-form";
import {
	blankEditorState,
	EDITOR_ACTION,
	type TEditorAction,
	type TEditorState,
} from "./editor-state";

type TArticleFields = Pick<TEditorState, "article" | "form" | "tagText">;

const articleFields = (article: TCmsArticle): TArticleFields => ({
	article,
	form: editableArticle(article),
	tagText: articleTagText(article),
});

const retitled = (state: TEditorState, title: string): TEditableArticle => {
	const followsTitle = !state.slugEdited && !state.article?.publishedAt;
	return {
		...state.form,
		title,
		...(followsTitle ? { slug: editorSlug(title) } : {}),
	};
};

const edited = (
	state: TEditorState,
	form: TEditableArticle,
	changes: Partial<TEditorState> = {},
): TEditorState => ({ ...state, ...changes, form, dirty: true });

export const editorReducer = (
	state: TEditorState,
	action: TEditorAction,
): TEditorState =>
	match(action)
		.with({ type: EDITOR_ACTION.RESET }, (): TEditorState => blankEditorState())
		.with(
			{ type: EDITOR_ACTION.LOAD_START },
			(): TEditorState => ({
				...state,
				article: null,
				dirty: false,
				loading: true,
			}),
		)
		.with(
			{ type: EDITOR_ACTION.LOADED },
			(loaded): TEditorState => ({
				...state,
				...articleFields(loaded.article),
				slugEdited: true,
				tab: EDITOR_TAB.WRITE,
			}),
		)
		.with(
			{ type: EDITOR_ACTION.LOAD_END },
			(): TEditorState => ({ ...state, loading: false }),
		)
		.with(
			{ type: EDITOR_ACTION.NAVIGATE },
			(navigation): TEditorState => ({
				...state,
				dirty: false,
				loading: navigation.loading,
			}),
		)
		.with(
			{ type: EDITOR_ACTION.SAVED },
			(saved): TEditorState => ({
				...state,
				...articleFields(saved.article),
				dirty: false,
			}),
		)
		.with(
			{ type: EDITOR_ACTION.CLEAN },
			(): TEditorState => ({ ...state, dirty: false }),
		)
		.with(
			{ type: EDITOR_ACTION.EDIT },
			(change): TEditorState =>
				edited(state, { ...state.form, ...change.patch }),
		)
		.with(
			{ type: EDITOR_ACTION.TITLE },
			(change): TEditorState => edited(state, retitled(state, change.title)),
		)
		.with(
			{ type: EDITOR_ACTION.SLUG },
			(change): TEditorState =>
				edited(
					state,
					{ ...state.form, slug: change.slug },
					{ slugEdited: true },
				),
		)
		.with(
			{ type: EDITOR_ACTION.TAGS },
			(change): TEditorState =>
				edited(
					state,
					{ ...state.form, tags: parseTags(change.text) },
					{ tagText: change.text },
				),
		)
		.with(
			{ type: EDITOR_ACTION.TAB },
			(change): TEditorState => ({ ...state, tab: change.tab }),
		)
		.exhaustive();
