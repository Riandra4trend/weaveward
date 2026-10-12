import "server-only";
import type { TRequestContext } from "@/lib/http";
import { logger } from "@/lib/logger";
import { CMS_MESSAGE } from "@/messages";
import { getCmsArticle } from "./articles";
import { cmsConflict, cmsNotFound } from "./error";
import { CMS_LOG_EVENT, cmsLogFields } from "./log-event";
import { cmsStore, type TCmsStore } from "./store";

export const deleteCmsArticle = async (
	id: string,
	version: number,
	context: TRequestContext,
	store: TCmsStore = cmsStore(),
): Promise<void> => {
	const article = await getCmsArticle(id, store);
	if (!article) {
		throw cmsNotFound(CMS_MESSAGE.ERROR.ARTICLE_NOT_FOUND);
	}
	if (version !== article.version) {
		throw cmsConflict(CMS_MESSAGE.ERROR.DELETE_CONFLICT);
	}
	const tombstoneVersion = article.version + 1;
	await store.save(
		{
			id,
			slug: article.slug,
			sourceSlug: article.sourceSlug,
			version: tombstoneVersion,
			deleted: true,
			updatedAt: new Date().toISOString(),
			article: null,
		},
		article.version,
	);
	logger.info(CMS_LOG_EVENT.ARTICLE_DELETED, {
		...cmsLogFields(context),
		id,
		slug: article.slug,
		articleVersion: tombstoneVersion,
		status: article.status,
	});
};
