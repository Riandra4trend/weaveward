import { type Dispatch, type RefObject, useEffect } from "react";
import { cmsArticleApiPath } from "@/lib/cms/api-route";
import type { TCmsArticleBody } from "@/lib/cms/types";
import { CMS_MESSAGE } from "@/messages";
import { NEW_ARTICLE } from "../_constants/editor";
import { adminPath } from "../_utils/admin-format";
import { isBlankSelection } from "../_utils/editor-form";
import { EDITOR_ACTION, type TEditorAction } from "../_utils/editor-state";
import type { TAppRouter } from "../_utils/types";
import { requestCms } from "../_utils/workspace-request";
import type { TSelectionRefs } from "./use-selection-refs";
import type { TWorkspaceAlerts } from "./use-workspace-alerts";

export type TEditorSelectionDeps = {
	selected: string | null;
	router: TAppRouter;
	refs: TSelectionRefs;
	dispatch: Dispatch<TEditorAction>;
	alerts: TWorkspaceAlerts;
	clearPreview: () => void;
	titleRef: RefObject<HTMLInputElement | null>;
};

type TActivity = () => boolean;

const leaveAllowed = (deps: TEditorSelectionDeps): boolean => {
	const guarded =
		deps.selected !== deps.refs.accepted.current &&
		(deps.refs.dirty.current || deps.refs.busy.current);
	return (
		!guarded ||
		window.confirm(
			deps.refs.busy.current
				? CMS_MESSAGE.WORKSPACE.LEAVE_BUSY
				: CMS_MESSAGE.WORKSPACE.LEAVE_UNSAVED,
		)
	);
};

const loadSelection = async (
	deps: TEditorSelectionDeps,
	selected: string,
	isActive: TActivity,
): Promise<void> => {
	deps.dispatch({ type: EDITOR_ACTION.LOAD_START });
	try {
		const result = await requestCms<TCmsArticleBody>(
			cmsArticleApiPath(selected),
		);
		if (isActive() && deps.refs.active.current === selected) {
			deps.refs.loaded.current = selected;
			deps.dispatch({ type: EDITOR_ACTION.LOADED, article: result.article });
		}
	} catch (cause) {
		if (isActive()) {
			deps.alerts.fail(cause, CMS_MESSAGE.EDITOR.LOAD_FAILED);
		}
	} finally {
		if (isActive()) {
			deps.dispatch({ type: EDITOR_ACTION.LOAD_END });
		}
	}
};

const focusTitleNextFrame = (
	deps: TEditorSelectionDeps,
	isActive: TActivity,
): void => {
	window.requestAnimationFrame((): void => {
		if (isActive()) {
			deps.titleRef.current?.focus();
		}
	});
};

const syncSelection = async (
	deps: TEditorSelectionDeps,
	isActive: TActivity,
): Promise<void> => {
	if (!isActive()) {
		return;
	}
	if (!leaveAllowed(deps)) {
		deps.router.replace(adminPath(deps.refs.accepted.current));
		return;
	}
	deps.refs.accepted.current = deps.selected;
	if (deps.refs.loaded.current === deps.selected) {
		return;
	}
	deps.refs.loaded.current = undefined;
	deps.alerts.clear();
	deps.clearPreview();
	deps.refs.dirty.current = false;
	if (isBlankSelection(deps.selected)) {
		deps.dispatch({ type: EDITOR_ACTION.RESET });
		deps.refs.loaded.current = deps.selected;
		if (deps.selected === NEW_ARTICLE) {
			focusTitleNextFrame(deps, isActive);
		}
		return;
	}
	await loadSelection(deps, deps.selected, isActive);
};

export const useEditorSelection = (deps: TEditorSelectionDeps): void => {
	useEffect((): (() => void) => {
		let active = true;
		const isActive = (): boolean => active;
		Promise.resolve().then((): Promise<void> => syncSelection(deps, isActive));
		return (): void => {
			active = false;
		};
	}, [deps.selected, deps.router]);
};
