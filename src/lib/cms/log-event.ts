import type { TRequestContext } from "@/lib/http";
import type { TLogFields } from "@/lib/logger";

export const CMS_LOG_EVENT = {
	LOGIN_SUCCEEDED: "cms.login_succeeded",
	LOGIN_FAILED: "cms.login_failed",
	LOGIN_RATE_LIMITED: "cms.login_rate_limited",
	LOGGED_OUT: "cms.logged_out",
	SESSION_REJECTED: "cms.session_rejected",
	ARTICLE_SAVED: "cms.article_saved",
	ARTICLE_PUBLISHED: "cms.article_published",
	ARTICLE_UNPUBLISHED: "cms.article_unpublished",
	ARTICLE_DELETED: "cms.article_deleted",
	MEDIA_UPLOADED: "cms.media_uploaded",
	MEDIA_REJECTED: "cms.media_rejected",
	STORAGE_UNAVAILABLE: "cms.storage_unavailable",
	MISCONFIGURED: "cms.misconfigured",
} as const;

export type TCmsLogEvent = (typeof CMS_LOG_EVENT)[keyof typeof CMS_LOG_EVENT];

export const cmsLogFields = (context: TRequestContext): TLogFields => ({
	route: context.route,
	requestId: context.requestId,
});
