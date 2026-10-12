import { type RefObject, useReducer, useRef, useState } from "react";
import { CMS_ARTICLE_STATUS } from "@/lib/cms/constants";
import { selectionMatches } from "../_utils/editor-form";
import {
	editorInsights,
	type TEditorInsights,
} from "../_utils/editor-insights";
import { editorLabels, type TEditorLabels } from "../_utils/editor-labels";
import { editorReducer } from "../_utils/editor-reducer";
import { initialEditorState, type TEditorState } from "../_utils/editor-state";
import type { TAppRouter } from "../_utils/types";
import type { TEditorDeps } from "./editor-deps";
import type { TArticleLibrary } from "./use-article-library";
import { type TArticlePreview, useArticlePreview } from "./use-article-preview";
import { type TArticleRemoval, useArticleRemoval } from "./use-article-removal";
import { type TArticleSave, useArticleSave } from "./use-article-save";
import { type TEditorChanges, useEditorChanges } from "./use-editor-changes";
import {
	type TEditorNavigation,
	useEditorNavigation,
} from "./use-editor-navigation";
import { useEditorSelection } from "./use-editor-selection";
import { useSelectionRefs } from "./use-selection-refs";
import {
	type TThumbnailUpload,
	useThumbnailUpload,
} from "./use-thumbnail-upload";
import { useUnsavedWarning } from "./use-unsaved-warning";
import type { TWorkspaceAlerts } from "./use-workspace-alerts";

export type TEditorElements = {
	title: RefObject<HTMLInputElement | null>;
	body: RefObject<HTMLTextAreaElement | null>;
	file: RefObject<HTMLInputElement | null>;
};

export type TArticleEditor = {
	state: TEditorState;
	pending: boolean;
	uploading: boolean;
	busy: boolean;
	locked: boolean;
	loadingView: boolean;
	published: boolean;
	slugLocked: boolean;
	labels: TEditorLabels;
	insights: TEditorInsights;
	preview: TArticlePreview;
	elements: TEditorElements;
	changes: TEditorChanges;
	saving: TArticleSave;
	removal: TArticleRemoval;
	thumbnail: TThumbnailUpload;
	navigation: TEditorNavigation;
};

export const useArticleEditor = (
	selected: string | null,
	router: TAppRouter,
	alerts: TWorkspaceAlerts,
	library: TArticleLibrary,
): TArticleEditor => {
	const [state, dispatch] = useReducer(
		editorReducer,
		selected,
		initialEditorState,
	);
	const [pending, setPending] = useState(false);
	const [uploading, setUploading] = useState(false);
	const busy = pending || uploading;
	const refs = useSelectionRefs(selected, state.dirty, busy);
	const elements: TEditorElements = {
		title: useRef<HTMLInputElement>(null),
		body: useRef<HTMLTextAreaElement>(null),
		file: useRef<HTMLInputElement>(null),
	};
	const preview = useArticlePreview(
		state.tab,
		selected,
		state.form.bodyMarkdown,
		alerts,
	);
	useEditorSelection({
		selected,
		router,
		refs,
		dispatch,
		alerts,
		clearPreview: preview.clear,
		titleRef: elements.title,
	});
	useUnsavedWarning(state.dirty);
	const changes = useEditorChanges(
		dispatch,
		alerts,
		state.form.bodyMarkdown,
		elements.body,
	);
	const deps: TEditorDeps = {
		selected,
		router,
		state,
		dispatch,
		refs,
		alerts,
		busy,
		setPending,
		setUploading,
		refreshLibrary: library.refresh,
		edit: changes.edit,
		titleRef: elements.title,
	};
	const matches = selectionMatches(selected, state.article);
	const published = state.article?.status === CMS_ARTICLE_STATUS.PUBLISHED;
	return {
		state,
		pending,
		uploading,
		busy,
		locked: busy || !matches || state.loading,
		loadingView: state.loading || !matches,
		published,
		slugLocked: Boolean(
			state.article?.publishedAt || state.article?.sourceSlug,
		),
		labels: editorLabels(state, { pending, uploading }, published),
		insights: editorInsights(state.form),
		preview,
		elements,
		changes,
		saving: useArticleSave(deps),
		removal: useArticleRemoval(deps),
		thumbnail: useThumbnailUpload(deps, elements.file),
		navigation: useEditorNavigation(deps),
	};
};
