import "server-only";
import { A, S } from "@mobily/ts-belt";
import { CMS_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { cmsBadRequest, cmsConflict, cmsInvalid } from "./error";
import { isSeedId, validCmsId, validMediaId } from "./ids";
import type { TCmsArticleInput } from "./schema";
import { cmsSeeds, hasSiteAsset } from "./seeds";
import type { TCmsStore } from "./store";
import type { TCmsArticle } from "./types";

const STATIC_IMAGE = /\.(?:png|jpe?g|webp|avif|svg)$/i;

const uploadedMediaId = (thumbnail: string): string =>
	S.startsWith(thumbnail, ROUTE.API_CMS_MEDIA)
		? S.sliceToEnd(thumbnail, ROUTE.API_CMS_MEDIA.length)
		: "";

const isStaticImage = (thumbnail: string): boolean =>
	STATIC_IMAGE.test(thumbnail) && hasSiteAsset(thumbnail);

export const assertThumbnailAvailable = async (
	thumbnail: string,
	store: TCmsStore,
): Promise<void> => {
	if (!thumbnail || isStaticImage(thumbnail)) {
		return;
	}
	const mediaId = uploadedMediaId(thumbnail);
	if (!(validMediaId(mediaId) && (await store.getMedia(mediaId)))) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.THUMBNAIL_MISSING, {
			thumbnail: CMS_MESSAGE.ERROR.THUMBNAIL_MISSING_FIELD,
		});
	}
};

export const requestedArticleId = (
	fields: TCmsArticleInput,
	id: string | undefined,
): string | undefined => {
	if (id && !validCmsId(id)) {
		throw cmsBadRequest(CMS_MESSAGE.ERROR.INVALID_ID);
	}
	if (fields.id && id && fields.id !== id) {
		throw cmsBadRequest(CMS_MESSAGE.ERROR.ID_MISMATCH);
	}
	if (!id && fields.id && !isSeedId(fields.id)) {
		throw cmsBadRequest(CMS_MESSAGE.ERROR.CREATE_WITH_ID);
	}
	return id || (fields.id && isSeedId(fields.id) ? fields.id : undefined);
};

export const assertExpectedVersion = (
	fields: TCmsArticleInput,
	existing: TCmsArticle | null,
): void => {
	if (existing && fields.version !== existing.version) {
		throw cmsConflict(CMS_MESSAGE.ERROR.SAVE_CONFLICT);
	}
	if (!existing && fields.version !== undefined && fields.version !== 0) {
		throw cmsConflict(CMS_MESSAGE.ERROR.NEW_VERSION_ZERO);
	}
};

export const assertSlugAvailable = (
	fields: TCmsArticleInput,
	existing: TCmsArticle | null,
): void => {
	const sourceSlug = existing?.sourceSlug;
	const locked = Boolean(existing && (sourceSlug || existing.publishedAt));
	if (locked && fields.slug !== existing?.slug) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.SLUG_LOCKED, {
			slug: CMS_MESSAGE.ERROR.SLUG_LOCKED_FIELD,
		});
	}
	const seeded = A.some(
		cmsSeeds(),
		(seed): boolean => seed.slug === fields.slug && seed.slug !== sourceSlug,
	);
	if (seeded) {
		throw cmsConflict(CMS_MESSAGE.ERROR.SLUG_SEEDED);
	}
};
