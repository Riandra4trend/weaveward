import type { MouseEvent } from "react";
import { match } from "ts-pattern";
import { CMS_API_ROUTE } from "@/lib/cms/api-route";
import { CMS_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { NEW_ARTICLE, TITLE_FOCUS_DELAY_MS } from "../_constants/editor";
import { REQUEST_METHOD } from "../_constants/request";
import { adminPath } from "../_utils/admin-format";
import { jsonRequest } from "../_utils/cms-client";
import { EDITOR_ACTION } from "../_utils/editor-state";
import { requestCms } from "../_utils/workspace-request";
import type { TEditorDeps } from "./editor-deps";

export type TEditorNavigation = {
	openLibrary: () => void;
	openArticle: (id: string) => void;
	createArticle: () => void;
	signOut: () => Promise<void>;
	guardHomeLink: (event: MouseEvent<HTMLAnchorElement>) => void;
};

const prepareEditor = (deps: TEditorDeps, id: string | undefined): void =>
	match(id)
		.with(NEW_ARTICLE, (): void => {
			deps.dispatch({ type: EDITOR_ACTION.RESET });
			window.setTimeout(
				(): void => deps.titleRef.current?.focus(),
				TITLE_FOCUS_DELAY_MS,
			);
		})
		.otherwise((value): void =>
			deps.dispatch({ type: EDITOR_ACTION.NAVIGATE, loading: Boolean(value) }),
		);

export const useEditorNavigation = (deps: TEditorDeps): TEditorNavigation => {
	const navigate = (id?: string): void => {
		if (deps.busy) {
			return;
		}
		if (
			deps.state.dirty &&
			!window.confirm(CMS_MESSAGE.WORKSPACE.LEAVE_UNSAVED)
		) {
			return;
		}
		deps.refs.dirty.current = false;
		deps.alerts.clear();
		prepareEditor(deps, id);
		deps.router.push(adminPath(id));
	};
	const signOut = async (): Promise<void> => {
		if (deps.busy) {
			return;
		}
		if (
			deps.state.dirty &&
			!window.confirm(CMS_MESSAGE.WORKSPACE.SIGN_OUT_UNSAVED)
		) {
			return;
		}
		try {
			await requestCms(
				CMS_API_ROUTE.LOGOUT,
				jsonRequest(REQUEST_METHOD.POST, {}),
			);
			deps.router.replace(ROUTE.ADMIN_LOGIN);
			deps.router.refresh();
		} catch (cause) {
			deps.alerts.fail(cause, CMS_MESSAGE.WORKSPACE.SIGN_OUT_FAILED);
		}
	};
	return {
		openLibrary: (): void => navigate(),
		openArticle: (id): void => navigate(id),
		createArticle: (): void => navigate(NEW_ARTICLE),
		signOut,
		guardHomeLink: (event): void => {
			if (deps.busy) {
				event.preventDefault();
			}
		},
	};
};
