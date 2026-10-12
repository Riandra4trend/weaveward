import "server-only";
import { A } from "@mobily/ts-belt";
import { CMS_MESSAGE } from "@/messages";
import { CMS_ARTICLE_STATUS } from "./constants";
import { cmsBadRequest } from "./error";
import { validCmsId } from "./ids";
import { cmsSeeds } from "./seeds";
import { cmsStore, type TCmsStore } from "./store";
import type { TCmsArticle, TCmsOverride } from "./types";

const visibleArticle = (record: TCmsOverride): TCmsArticle | undefined =>
	!record.deleted && record.article ? record.article : undefined;

const publishedArticle = (record: TCmsOverride): TCmsArticle | undefined =>
	record.article?.status === CMS_ARTICLE_STATUS.PUBLISHED
		? visibleArticle(record)
		: undefined;

const newestFirst = (left: TCmsArticle, right: TCmsArticle): number =>
	right.updatedAt.localeCompare(left.updatedAt) ||
	left.title.localeCompare(right.title);

export const listCmsOverrides = async (
	store: TCmsStore = cmsStore(),
): Promise<TCmsOverride[]> => store.list();

export const listPublishedCmsArticles = async (
	store: TCmsStore = cmsStore(),
): Promise<TCmsArticle[]> => [
	...A.filterMap(await store.list(), publishedArticle),
];

export const listCmsArticles = async (
	store: TCmsStore = cmsStore(),
): Promise<TCmsArticle[]> => {
	const records = await store.list();
	const overridden = new Set(
		A.filterMap(
			records,
			(record): string | undefined => record.sourceSlug || undefined,
		),
	);
	const seeds = A.filter(
		cmsSeeds(),
		(seed): boolean => !overridden.has(seed.slug),
	);
	return [
		...A.sort([...seeds, ...A.filterMap(records, visibleArticle)], newestFirst),
	];
};

export const getCmsArticle = async (
	id: string,
	store: TCmsStore = cmsStore(),
): Promise<TCmsArticle | null> => {
	if (!validCmsId(id)) {
		throw cmsBadRequest(CMS_MESSAGE.ERROR.INVALID_ID);
	}
	const record = A.find(await store.list(), (item): boolean => item.id === id);
	if (record) {
		return record.deleted ? null : record.article;
	}
	return A.find(cmsSeeds(), (seed): boolean => seed.id === id) ?? null;
};
