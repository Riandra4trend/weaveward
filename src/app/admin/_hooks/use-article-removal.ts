import { cmsArticleApiPath } from "@/lib/cms/api-route";
import { CMS_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { REQUEST_METHOD } from "../_constants/request";
import { jsonRequest } from "../_utils/cms-client";
import { EDITOR_ACTION } from "../_utils/editor-state";
import { deleteConfirmation } from "../_utils/save-rules";
import { requestCms } from "../_utils/workspace-request";
import type { TEditorDeps } from "./editor-deps";

export type TArticleRemoval = {
	remove: () => Promise<void>;
};

export const useArticleRemoval = (deps: TEditorDeps): TArticleRemoval => {
	const remove = async (): Promise<void> => {
		const article = deps.state.article;
		if (
			deps.busy ||
			!article ||
			article.id !== deps.selected ||
			!window.confirm(deleteConfirmation(article.title))
		) {
			return;
		}
		deps.setPending(true);
		deps.alerts.clearError();
		const deletingSelection = deps.selected;
		try {
			await requestCms(
				cmsArticleApiPath(article.id),
				jsonRequest(REQUEST_METHOD.DELETE, { version: article.version }),
			);
			await deps.refreshLibrary();
			if (deps.refs.active.current !== deletingSelection) {
				return;
			}
			deps.dispatch({ type: EDITOR_ACTION.CLEAN });
			deps.refs.dirty.current = false;
			deps.router.replace(ROUTE.ADMIN);
			deps.alerts.announce(CMS_MESSAGE.LIBRARY.ARTICLE_DELETED);
		} catch (cause) {
			if (deps.refs.active.current === deletingSelection) {
				deps.alerts.fail(cause, CMS_MESSAGE.EDITOR.DELETE_FAILED);
			}
		} finally {
			deps.setPending(false);
		}
	};
	return { remove };
};
