import { A, S } from "@mobily/ts-belt";
import { expect, test } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import {
	getCmsArticle,
	listCmsArticles,
	listCmsOverrides,
	listPublishedCmsArticles,
} from "./articles";
import { CMS_ARTICLE_STATUS, CMS_SEED_PREFIX } from "./constants";
import { deleteCmsArticle } from "./delete-article";
import { cmsPublicationDate } from "./publication-date";
import { saveCmsArticle } from "./save-article";
import { createLocalCmsStore } from "./store";
import {
	isCmsError,
	required,
	TEST_ARTICLE,
	testContext,
	withCmsFixture,
} from "./test-support";

const COMPETING_TITLE = "A competing draft update";
const CHANGED_SLUG = "changed-published-url";
const API_IMAGE = "/api/admin/session";
const API_IMAGE_ALT = "Bad API image";

const FULFILLED = "fulfilled";

const isFulfilled = (result: PromiseSettledResult<unknown>): boolean =>
	result.status === FULFILLED;

const rejectionStatus = (
	results: readonly PromiseSettledResult<unknown>[],
): unknown =>
	(
		A.find(results, (result): boolean => !isFulfilled(result)) as
			| PromiseRejectedResult
			| undefined
	)?.reason?.status;

test("durable draft/publish, version conflicts, slug reservation, seed override and tombstone", (): Promise<void> =>
	withCmsFixture(async (directory): Promise<void> => {
		const store = createLocalCmsStore(directory);
		const context = testContext();
		const draft = await saveCmsArticle(TEST_ARTICLE, undefined, context, store);
		expect(draft.version).toBe(1);
		expect(draft.publishedAt).toBe(null);
		expect((await listPublishedCmsArticles(store)).length).toBe(0);
		const reloaded = await getCmsArticle(
			draft.id,
			createLocalCmsStore(directory),
		);
		expect(reloaded?.title).toBe(draft.title);
		const competing = await Promise.allSettled([
			saveCmsArticle(
				{ ...draft, status: CMS_ARTICLE_STATUS.PUBLISHED },
				draft.id,
				context,
				store,
			),
			saveCmsArticle(
				{ ...draft, title: COMPETING_TITLE },
				draft.id,
				context,
				store,
			),
		]);
		expect(A.filter(competing, isFulfilled).length).toBe(1);
		expect(rejectionStatus(competing)).toBe(HTTP_STATUS.CONFLICT);
		const published = required(await getCmsArticle(draft.id, store));
		expect(published.status).toBe(CMS_ARTICLE_STATUS.PUBLISHED);
		expect(published.date).toBe(
			cmsPublicationDate(required(published.publishedAt)),
		);
		expect(published.topicYear).toBe(TEST_ARTICLE.topicYear);
		await expect(
			saveCmsArticle(
				{ ...published, slug: CHANGED_SLUG },
				published.id,
				context,
				store,
			),
		).rejects.toSatisfy(isCmsError(HTTP_STATUS.BAD_REQUEST));
		await expect(
			saveCmsArticle(
				{ ...TEST_ARTICLE, thumbnail: API_IMAGE, thumbnailAlt: API_IMAGE_ALT },
				undefined,
				context,
				store,
			),
		).rejects.toSatisfy(isCmsError(HTTP_STATUS.BAD_REQUEST));
		const seed = required(
			A.find(await listCmsArticles(store), (item): boolean =>
				S.startsWith(item.id, CMS_SEED_PREFIX),
			),
		);
		await expect(
			saveCmsArticle(
				{ ...TEST_ARTICLE, slug: seed.slug },
				undefined,
				context,
				store,
			),
		).rejects.toSatisfy(isCmsError(HTTP_STATUS.CONFLICT));
		const seedDraft = { ...seed, status: CMS_ARTICLE_STATUS.DRAFT };
		const savedSeed = await saveCmsArticle(seedDraft, seed.id, context, store);
		expect(savedSeed.version).toBe(1);
		expect(savedSeed.sourceSlug).toBe(seed.slug);
		const sameSlug = A.filter(
			await listCmsArticles(store),
			(item): boolean => item.slug === seed.slug,
		);
		expect(sameSlug.length).toBe(1);
		await expect(
			saveCmsArticle(seedDraft, seed.id, context, store),
		).rejects.toSatisfy(isCmsError(HTTP_STATUS.CONFLICT));
		await deleteCmsArticle(seed.id, savedSeed.version, context, store);
		expect(await getCmsArticle(seed.id, store)).toBe(null);
		const tombstone = A.find(
			await listCmsOverrides(store),
			(item): boolean => item.id === seed.id,
		);
		expect(tombstone?.deleted).toBe(true);
		expect(tombstone?.article).toBe(null);
		await deleteCmsArticle(published.id, published.version, context, store);
		expect((await listPublishedCmsArticles(store)).length).toBe(0);
	}));
