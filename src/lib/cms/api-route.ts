import { ROUTE } from "@/shared/routes";

export const CMS_API_ROUTE = {
	ARTICLES: "/api/admin/articles",
	ARTICLE: "/api/admin/articles/[id]",
	LOGIN: "/api/admin/login",
	LOGOUT: "/api/admin/logout",
	MEDIA: "/api/admin/media",
	PREVIEW: "/api/admin/preview",
	SESSION: "/api/admin/session",
	PUBLIC_MEDIA: "/api/cms-media/[id]",
} as const;

export const cmsArticleApiPath = (id: string): string =>
	`${CMS_API_ROUTE.ARTICLES}/${encodeURIComponent(id)}`;

export const cmsMediaUrl = (id: string): string =>
	`${ROUTE.API_CMS_MEDIA}${id}`;
