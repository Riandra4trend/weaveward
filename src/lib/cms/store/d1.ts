import "server-only";
import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { type EAppError, isAppError } from "@/lib/http";
import { CMS_MESSAGE } from "@/messages";
import { CMS_LOGIN_LIMIT, type TCmsMediaMime } from "../constants";
import { cmsConflict, cmsStorageError } from "../error";
import type { TCmsMedia, TCmsOverride } from "../types";
import { CMS_SQL, UNIQUE_VIOLATION } from "./d1-sql";
import type { TCmsDatabase, TCmsRunResult, TCmsStore } from "./types";

type TPayloadRow = {
	payload_json: string;
};

type TMediaRow = {
	id: string;
	mime_type: TCmsMediaMime;
	created_at: string;
	bytes: number[] | ArrayBuffer;
};

const writeRecord = (
	db: TCmsDatabase,
	record: TCmsOverride,
	expectedVersion: number,
): Promise<TCmsRunResult> =>
	expectedVersion === 0
		? db
				.prepare(CMS_SQL.INSERT_ARTICLE)
				.bind(
					record.id,
					record.slug,
					record.sourceSlug ?? null,
					record.version,
					Number(record.deleted),
					record.updatedAt,
					JSON.stringify(record),
				)
				.run()
		: db
				.prepare(CMS_SQL.UPDATE_ARTICLE)
				.bind(
					record.slug,
					record.version,
					Number(record.deleted),
					record.updatedAt,
					JSON.stringify(record),
					record.id,
					expectedVersion,
				)
				.run();

const saveFailure = (error: unknown): EAppError =>
	match(error)
		.when(isAppError, (expected): EAppError => expected)
		.when(
			(value): boolean => UNIQUE_VIOLATION.test(String(value)),
			(): EAppError => cmsConflict(CMS_MESSAGE.ERROR.ARTICLE_EXISTS),
		)
		.otherwise(
			(cause): EAppError =>
				cmsStorageError(CMS_MESSAGE.ERROR.DATABASE_UNAVAILABLE, cause),
		);

const saveRecord = async (
	db: TCmsDatabase,
	record: TCmsOverride,
	expectedVersion: number,
): Promise<void> => {
	try {
		const result = await writeRecord(db, record, expectedVersion);
		if (result.meta.changes !== 1) {
			throw cmsConflict(CMS_MESSAGE.ERROR.SAVE_CONFLICT);
		}
	} catch (error) {
		throw saveFailure(error);
	}
};

const reserveAttempt = async (
	db: TCmsDatabase,
	ipHash: string,
	now: number,
): Promise<boolean> => {
	const windowStart = now - CMS_LOGIN_LIMIT.WINDOW_MS;
	await db.prepare(CMS_SQL.PRUNE_ATTEMPTS).bind(windowStart).run();
	const result = await db
		.prepare(CMS_SQL.RESERVE_ATTEMPT)
		.bind(crypto.randomUUID(), ipHash, now, windowStart, ipHash, windowStart)
		.run();
	return result.meta.changes === 1;
};

const findMedia = async (
	db: TCmsDatabase,
	id: string,
): Promise<TCmsMedia | null> => {
	const row = await db.prepare(CMS_SQL.FIND_MEDIA).bind(id).first<TMediaRow>();
	return row
		? {
				id: row.id,
				mimeType: row.mime_type,
				createdAt: row.created_at,
				bytes: new Uint8Array(row.bytes),
			}
		: null;
};

export const createD1CmsStore = (db: TCmsDatabase): TCmsStore => ({
	list: async (): Promise<TCmsOverride[]> => {
		const rows = await db.prepare(CMS_SQL.LIST_ARTICLES).all<TPayloadRow>();
		return [
			...A.map(
				rows.results,
				(row): TCmsOverride => JSON.parse(row.payload_json) as TCmsOverride,
			),
		];
	},
	save: (record, expectedVersion): Promise<void> =>
		saveRecord(db, record, expectedVersion),
	reserveLogin: (ipHash, now): Promise<boolean> =>
		reserveAttempt(db, ipHash, now),
	createSession: async (id, expiresAt): Promise<void> => {
		await db.prepare(CMS_SQL.PRUNE_SESSIONS).bind(Date.now()).run();
		await db.prepare(CMS_SQL.INSERT_SESSION).bind(id, expiresAt).run();
	},
	hasSession: async (id, now): Promise<boolean> =>
		Boolean(await db.prepare(CMS_SQL.FIND_SESSION).bind(id, now).first()),
	deleteSession: async (id): Promise<void> => {
		await db.prepare(CMS_SQL.DELETE_SESSION).bind(id).run();
	},
	saveMedia: async (media): Promise<void> => {
		await db
			.prepare(CMS_SQL.INSERT_MEDIA)
			.bind(
				media.id,
				media.mimeType,
				media.createdAt,
				media.bytes.slice().buffer as ArrayBuffer,
			)
			.run();
	},
	getMedia: (id): Promise<TCmsMedia | null> => findMedia(db, id),
});
