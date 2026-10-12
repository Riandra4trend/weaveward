import {
	CMS_ARTICLE_STATUS,
	type TCmsArticleStatus,
} from "@/lib/cms/constants";
import type { TCmsArticle, TCmsArticleBody } from "@/lib/cms/types";
import { CMS_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../_constants/request";
import { adminPath } from "../_utils/admin-format";
import { jsonRequest } from "../_utils/cms-client";
import { EDITOR_ACTION } from "../_utils/editor-state";
import { saveBlocker, savePayload, saveTarget } from "../_utils/save-rules";
import { requestCms } from "../_utils/workspace-request";
import type { TEditorDeps } from "./editor-deps";

export type TArticleSave = {
	save: (status: TCmsArticleStatus) => Promise<void>;
	saveCurrent: () => Promise<void>;
	unpublish: () => Promise<void>;
};

const savedNotice = (status: TCmsArticleStatus): string =>
	status === CMS_ARTICLE_STATUS.PUBLISHED
		? CMS_MESSAGE.EDITOR.PUBLISHED_NOTICE
		: CMS_MESSAGE.EDITOR.DRAFT_NOTICE;

const sendSave = async (
	deps: TEditorDeps,
	status: TCmsArticleStatus,
	existing: TCmsArticle | null,
): Promise<TCmsArticle> => {
	const method = existing ? REQUEST_METHOD.PUT : REQUEST_METHOD.POST;
	const body = savePayload(deps.state.form, status, existing);
	const result = await requestCms<TCmsArticleBody>(
		saveTarget(existing),
		jsonRequest(method, body),
	);
	return result.article;
};

const acceptSaved = (deps: TEditorDeps, article: TCmsArticle): void => {
	deps.dispatch({ type: EDITOR_ACTION.SAVED, article });
	deps.refs.dirty.current = false;
};

const adoptCreated = (deps: TEditorDeps, article: TCmsArticle): void => {
	deps.refs.accepted.current = article.id;
	deps.refs.loaded.current = article.id;
	deps.router.replace(adminPath(article.id));
};

export const useArticleSave = (deps: TEditorDeps): TArticleSave => {
	const save = async (status: TCmsArticleStatus): Promise<void> => {
		if (deps.busy) {
			return;
		}
		const blocker = saveBlocker(deps.selected, deps.state, status);
		if (blocker) {
			deps.alerts.warn(blocker);
			return;
		}
		deps.setPending(true);
		deps.alerts.clear();
		const savingSelection = deps.selected;
		const existing = deps.state.article;
		try {
			const article = await sendSave(deps, status, existing);
			if (deps.refs.active.current !== savingSelection) {
				return;
			}
			acceptSaved(deps, article);
			const savedSelection = existing ? savingSelection : article.id;
			if (!existing) {
				adoptCreated(deps, article);
			}
			await deps.refreshLibrary();
			const current = deps.refs.active.current;
			if (
				current === savedSelection ||
				(!existing && current === savingSelection)
			) {
				deps.alerts.announce(savedNotice(status));
			}
		} catch (cause) {
			if (deps.refs.active.current === savingSelection) {
				deps.alerts.fail(cause, CMS_MESSAGE.EDITOR.SAVE_FAILED);
			}
		} finally {
			deps.setPending(false);
		}
	};
	const unpublish = async (): Promise<void> => {
		if (!window.confirm(CMS_MESSAGE.EDITOR.UNPUBLISH_CONFIRM)) {
			return;
		}
		await save(CMS_ARTICLE_STATUS.DRAFT);
	};
	return {
		save,
		saveCurrent: (): Promise<void> =>
			save(deps.state.article?.status ?? CMS_ARTICLE_STATUS.DRAFT),
		unpublish,
	};
};
