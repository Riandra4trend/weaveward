import type { TCmsArticle } from "@/lib/cms/types";
import {
	EDITOR_TAB,
	EMPTY_EDITABLE,
	type TEditableArticle,
	type TEditorTab,
} from "../_constants/editor";
import { isBlankSelection } from "./editor-form";

export type TEditorState = {
	article: TCmsArticle | null;
	form: TEditableArticle;
	dirty: boolean;
	tagText: string;
	slugEdited: boolean;
	tab: TEditorTab;
	loading: boolean;
};

export const EDITOR_ACTION = {
	RESET: "reset",
	LOAD_START: "load-start",
	LOADED: "loaded",
	LOAD_END: "load-end",
	NAVIGATE: "navigate",
	SAVED: "saved",
	CLEAN: "clean",
	EDIT: "edit",
	TITLE: "title",
	SLUG: "slug",
	TAGS: "tags",
	TAB: "tab",
} as const;

export type TEditorAction =
	| { type: typeof EDITOR_ACTION.RESET }
	| { type: typeof EDITOR_ACTION.LOAD_START }
	| { type: typeof EDITOR_ACTION.LOADED; article: TCmsArticle }
	| { type: typeof EDITOR_ACTION.LOAD_END }
	| { type: typeof EDITOR_ACTION.NAVIGATE; loading: boolean }
	| { type: typeof EDITOR_ACTION.SAVED; article: TCmsArticle }
	| { type: typeof EDITOR_ACTION.CLEAN }
	| { type: typeof EDITOR_ACTION.EDIT; patch: Partial<TEditableArticle> }
	| { type: typeof EDITOR_ACTION.TITLE; title: string }
	| { type: typeof EDITOR_ACTION.SLUG; slug: string }
	| { type: typeof EDITOR_ACTION.TAGS; text: string }
	| { type: typeof EDITOR_ACTION.TAB; tab: TEditorTab };

export const blankEditorState = (): TEditorState => ({
	article: null,
	form: EMPTY_EDITABLE,
	dirty: false,
	tagText: "",
	slugEdited: false,
	tab: EDITOR_TAB.WRITE,
	loading: false,
});

export const initialEditorState = (selected: string | null): TEditorState => ({
	...blankEditorState(),
	loading: !isBlankSelection(selected),
});
