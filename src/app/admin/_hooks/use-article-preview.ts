import { useEffect, useState } from "react";
import { CMS_API_ROUTE } from "@/lib/cms/api-route";
import type { TCmsPreview } from "@/lib/cms/types";
import { CMS_MESSAGE } from "@/messages";
import {
	EDITOR_TAB,
	PREVIEW_DELAY_MS,
	type TEditorTab,
} from "../_constants/editor";
import { REQUEST_METHOD } from "../_constants/request";
import { isAbortError, jsonRequest } from "../_utils/cms-client";
import { requestCms } from "../_utils/workspace-request";
import type { TWorkspaceAlerts } from "./use-workspace-alerts";

export type TArticlePreview = {
	html: string;
	previewing: boolean;
	clear: () => void;
};

export const useArticlePreview = (
	tab: TEditorTab,
	selected: string | null,
	markdown: string,
	alerts: TWorkspaceAlerts,
): TArticlePreview => {
	const [html, setHtml] = useState("");
	const [previewing, setPreviewing] = useState(false);

	useEffect((): (() => void) | undefined => {
		if (tab !== EDITOR_TAB.PREVIEW || !selected) {
			return undefined;
		}
		const controller = new AbortController();
		const render = (): void => {
			setPreviewing(true);
			requestCms<TCmsPreview>(
				CMS_API_ROUTE.PREVIEW,
				jsonRequest(
					REQUEST_METHOD.POST,
					{ bodyMarkdown: markdown },
					controller.signal,
				),
			)
				.then((result): void => setHtml(result.html))
				.catch((cause: unknown): void => {
					if (!isAbortError(cause)) {
						alerts.fail(cause, CMS_MESSAGE.SHARED.ACTION_FAILED);
					}
				})
				.finally((): void => {
					if (!controller.signal.aborted) {
						setPreviewing(false);
					}
				});
		};
		const timeout = window.setTimeout(render, PREVIEW_DELAY_MS);
		return (): void => {
			window.clearTimeout(timeout);
			controller.abort();
		};
	}, [tab, selected, markdown]);

	return { html, previewing, clear: (): void => setHtml("") };
};
