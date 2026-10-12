import type { Dispatch, RefObject } from "react";
import type { TEditableArticle } from "../_constants/editor";
import type { TEditorAction, TEditorState } from "../_utils/editor-state";
import type { TAppRouter } from "../_utils/types";
import type { TSelectionRefs } from "./use-selection-refs";
import type { TWorkspaceAlerts } from "./use-workspace-alerts";

export type TEditorDeps = {
	selected: string | null;
	router: TAppRouter;
	state: TEditorState;
	dispatch: Dispatch<TEditorAction>;
	refs: TSelectionRefs;
	alerts: TWorkspaceAlerts;
	busy: boolean;
	setPending: (pending: boolean) => void;
	setUploading: (uploading: boolean) => void;
	refreshLibrary: () => Promise<void>;
	edit: (patch: Partial<TEditableArticle>) => void;
	titleRef: RefObject<HTMLInputElement | null>;
};
