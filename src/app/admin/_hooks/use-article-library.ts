import { useEffect, useState } from "react";
import { CMS_API_ROUTE } from "@/lib/cms/api-route";
import type {
	TCmsAdminState,
	TCmsArticle,
	TCmsArticlesBody,
} from "@/lib/cms/types";
import { CMS_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import type { TAppRouter } from "../_utils/types";
import { requestCms } from "../_utils/workspace-request";
import type { TWorkspaceAlerts } from "./use-workspace-alerts";

export type TArticleLibrary = {
	articles: readonly TCmsArticle[];
	ready: boolean;
	refresh: () => Promise<void>;
};

const fetchArticles = async (): Promise<TCmsArticle[]> =>
	(await requestCms<TCmsArticlesBody>(CMS_API_ROUTE.ARTICLES)).articles;

export const useArticleLibrary = (
	router: TAppRouter,
	alerts: TWorkspaceAlerts,
): TArticleLibrary => {
	const [articles, setArticles] = useState<readonly TCmsArticle[]>([]);
	const [ready, setReady] = useState(false);

	useEffect((): (() => void) => {
		let active = true;
		const open = async (): Promise<void> => {
			try {
				const session = await requestCms<TCmsAdminState>(CMS_API_ROUTE.SESSION);
				if (!session.authenticated) {
					router.replace(ROUTE.ADMIN_LOGIN);
					return;
				}
				const loaded = await fetchArticles();
				if (active) {
					setArticles(loaded);
					setReady(true);
				}
			} catch (cause) {
				if (active) {
					alerts.fail(cause, CMS_MESSAGE.SHARED.ACTION_FAILED);
				}
			}
		};
		open();
		return (): void => {
			active = false;
		};
	}, [router]);

	return {
		articles,
		ready,
		refresh: async (): Promise<void> => setArticles(await fetchArticles()),
	};
};
