import { A } from "@mobily/ts-belt";
import { expect, test } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import {
	getCmsArticle,
	listCmsOverrides,
	listPublishedCmsArticles,
} from "./articles";
import {
	CMS_ARTICLE_STATUS,
	CMS_LOGIN_LIMIT,
	CMS_MEDIA_MIME,
} from "./constants";
import { deleteCmsArticle } from "./delete-article";
import { saveCmsArticle } from "./save-article";
import { createD1CmsStore } from "./store";
import { openMigratedDatabase, sqliteCmsDatabase } from "./test-sqlite";
import {
	isCmsError,
	required,
	TEST_ARTICLE,
	testContext,
} from "./test-support";

const COMPETING_TITLE = "Competing SQL update";
const SQL_CLIENT = "sql-hashed-client";
const GLOBAL_CLIENT = "client-over-global-limit";
const CLIENT_PREFIX = "client-";
const SESSION_ID = "sql-test-session";
const SESSION_TTL_MS = 10_000;
const CONCURRENT_ATTEMPTS = 12;
const PNG_PREFIX = [137, 80, 78, 71];

const FULFILLED = "fulfilled";

const isFulfilled = (result: PromiseSettledResult<unknown>): boolean =>
	result.status === FULFILLED;

test("D1 SQL implements the same CAS, tombstones, durable rate limit and BLOB persistence", async (): Promise<void> => {
	const database = await openMigratedDatabase();
	try {
		const store = createD1CmsStore(sqliteCmsDatabase(database));
		const context = testContext();
		const draft = await saveCmsArticle(TEST_ARTICLE, undefined, context, store);
		expect((await listPublishedCmsArticles(store)).length).toBe(0);
		const results = await Promise.allSettled([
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
		expect(A.filter(results, isFulfilled).length).toBe(1);
		const rejection = A.find(
			results,
			(result): boolean => !isFulfilled(result),
		) as PromiseRejectedResult;
		expect(rejection.reason.status).toBe(HTTP_STATUS.CONFLICT);
		const published = required(await getCmsArticle(draft.id, store));
		expect((await listPublishedCmsArticles(store)).length).toBe(1);
		await expect(
			saveCmsArticle(TEST_ARTICLE, undefined, context, store),
		).rejects.toSatisfy(isCmsError(HTTP_STATUS.CONFLICT));
		const now = Date.now();
		const slots = await Promise.all(
			A.makeWithIndex(
				CONCURRENT_ATTEMPTS,
				(): Promise<boolean> => store.reserveLogin(SQL_CLIENT, now),
			),
		);
		expect(A.filter(slots, Boolean).length).toBe(CMS_LOGIN_LIMIT.PER_CLIENT);
		const others = A.makeWithIndex(
			CMS_LOGIN_LIMIT.TOTAL - CMS_LOGIN_LIMIT.PER_CLIENT,
			(index): string => `${CLIENT_PREFIX}${index}`,
		);
		for (const client of others) {
			expect(await store.reserveLogin(client, now)).toBe(true);
		}
		expect(await store.reserveLogin(GLOBAL_CLIENT, now)).toBe(false);
		expect(
			await store.reserveLogin(SQL_CLIENT, now + CMS_LOGIN_LIMIT.WINDOW_MS + 1),
		).toBe(true);
		await store.createSession(SESSION_ID, now + SESSION_TTL_MS);
		expect(await store.hasSession(SESSION_ID, now)).toBe(true);
		await store.deleteSession(SESSION_ID);
		expect(await store.hasSession(SESSION_ID, now)).toBe(false);
		const id = crypto.randomUUID();
		await store.saveMedia({
			id,
			bytes: new Uint8Array(PNG_PREFIX),
			mimeType: CMS_MEDIA_MIME.PNG,
			createdAt: new Date().toISOString(),
		});
		expect((await store.getMedia(id))?.bytes).toStrictEqual(
			new Uint8Array(PNG_PREFIX),
		);
		await deleteCmsArticle(published.id, published.version, context, store);
		expect((await listCmsOverrides(store))[0].deleted).toBe(true);
		expect((await listPublishedCmsArticles(store)).length).toBe(0);
	} finally {
		database.close();
	}
});
