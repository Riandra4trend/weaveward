import { useRouter, useSearchParams } from "next/navigation";
import { match } from "ts-pattern";
import { ARTICLE_QUERY_KEY } from "../_constants/editor";
import { type TWorkspaceView, WORKSPACE_VIEW } from "../_constants/library";
import { articleCategories } from "../_utils/library";
import { type TArticleEditor, useArticleEditor } from "./use-article-editor";
import { type TArticleLibrary, useArticleLibrary } from "./use-article-library";
import { type TLibraryFilters, useLibraryFilters } from "./use-library-filters";
import { useSessionExpiry } from "./use-session-expiry";
import {
	type TWorkspaceAlerts,
	useWorkspaceAlerts,
} from "./use-workspace-alerts";

export type TAdminWorkspace = {
	selected: string | null;
	view: TWorkspaceView;
	categories: readonly string[];
	alerts: TWorkspaceAlerts;
	library: TArticleLibrary;
	filters: TLibraryFilters;
	editor: TArticleEditor;
};

const workspaceView = (
	ready: boolean,
	selected: string | null,
	loadingView: boolean,
): TWorkspaceView =>
	match({ ready, selected: Boolean(selected), loadingView })
		.with({ ready: false }, (): TWorkspaceView => WORKSPACE_VIEW.OPENING)
		.with({ selected: false }, (): TWorkspaceView => WORKSPACE_VIEW.LIBRARY)
		.with({ loadingView: true }, (): TWorkspaceView => WORKSPACE_VIEW.LOADING)
		.otherwise((): TWorkspaceView => WORKSPACE_VIEW.EDITOR);

export const useAdminWorkspace = (): TAdminWorkspace => {
	const router = useRouter();
	const selected = useSearchParams().get(ARTICLE_QUERY_KEY);
	const alerts = useWorkspaceAlerts();
	useSessionExpiry(router);
	const library = useArticleLibrary(router, alerts);
	const filters = useLibraryFilters(library.articles);
	const editor = useArticleEditor(selected, router, alerts, library);
	return {
		selected,
		view: workspaceView(library.ready, selected, editor.loadingView),
		categories: articleCategories(library.articles),
		alerts,
		library,
		filters,
		editor,
	};
};
