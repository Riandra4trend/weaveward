import "server-only";
import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import type { TRequestContext } from "@/lib/http";
import { logger } from "@/lib/logger";
import { CMS_MESSAGE } from "@/messages";
import {
	assertExpectedVersion,
	assertSlugAvailable,
	assertThumbnailAvailable,
	requestedArticleId,
} from "./article-guards";
import { getCmsArticle } from "./articles";
import { CMS_ARTICLE_STATUS } from "./constants";
import { cmsNotFound } from "./error";
import { CMS_LOG_EVENT, cmsLogFields, type TCmsLogEvent } from "./log-event";
import { cmsPublicationDate } from "./publication-date";
import { parseCmsArticleInput } from "./request-input";
import type { TCmsArticleInput } from "./schema";
import { cmsStore, type TCmsStore } from "./store";
import type { TCmsArticle, TCmsOverride } from "./types";

const buildArticle = (
	fields: TCmsArticleInput,
	existing: TCmsArticle | null,
	now: string,
): TCmsArticle => {
	const publishedAt =
		existing?.publishedAt ??
		(fields.status === CMS_ARTICLE_STATUS.PUBLISHED ? now : null);
	return {
		id: existing?.id ?? crypto.randomUUID(),
		version: (existing?.version ?? 0) + 1,
		title: fields.title,
		slug: fields.slug,
		bodyMarkdown: fields.bodyMarkdown,
		excerpt: fields.excerpt,
		category: fields.category,
		tags: [...A.uniq(fields.tags)],
		service: fields.service,
		thumbnail: fields.thumbnail,
		thumbnailAlt: fields.thumbnailAlt,
		metaTitle: fields.metaTitle,
		metaDescription: fields.metaDescription,
		status: fields.status,
		publishedAt,
		updatedAt: now,
		date: existing?.publishedAt
			? existing.date
			: cmsPublicationDate(publishedAt ?? now),
		...(fields.topicYear ? { topicYear: fields.topicYear } : {}),
		...(existing?.sourceSlug ? { sourceSlug: existing.sourceSlug } : {}),
	};
};

const toOverride = (
	article: TCmsArticle,
	existing: TCmsArticle | null,
	now: string,
): TCmsOverride => ({
	id: article.id,
	slug: article.slug,
	sourceSlug: existing?.sourceSlug,
	version: article.version,
	deleted: false,
	updatedAt: now,
	article,
});

const isPublished = (article: TCmsArticle | null): boolean =>
	article?.status === CMS_ARTICLE_STATUS.PUBLISHED;

const savedEvent = (
	article: TCmsArticle,
	existing: TCmsArticle | null,
): TCmsLogEvent =>
	match([isPublished(existing), isPublished(article)])
		.with([false, true], (): TCmsLogEvent => CMS_LOG_EVENT.ARTICLE_PUBLISHED)
		.with([true, false], (): TCmsLogEvent => CMS_LOG_EVENT.ARTICLE_UNPUBLISHED)
		.otherwise((): TCmsLogEvent => CMS_LOG_EVENT.ARTICLE_SAVED);

export const saveCmsArticle = async (
	input: unknown,
	id: string | undefined,
	context: TRequestContext,
	store: TCmsStore = cmsStore(),
): Promise<TCmsArticle> => {
	const fields = parseCmsArticleInput(input);
	await assertThumbnailAvailable(fields.thumbnail, store);
	const requestedId = requestedArticleId(fields, id);
	const existing = requestedId ? await getCmsArticle(requestedId, store) : null;
	if (requestedId && !existing) {
		throw cmsNotFound(CMS_MESSAGE.ERROR.ARTICLE_NOT_FOUND);
	}
	assertExpectedVersion(fields, existing);
	assertSlugAvailable(fields, existing);
	const now = new Date().toISOString();
	const article = buildArticle(fields, existing, now);
	await store.save(toOverride(article, existing, now), existing?.version ?? 0);
	logger.info(savedEvent(article, existing), {
		...cmsLogFields(context),
		id: article.id,
		slug: article.slug,
		articleVersion: article.version,
		status: article.status,
	});
	return article;
};
