import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ERROR_CODE } from "@/lib/http";
import { HTTP_STATUS } from "@/shared/http";
import { MARKETPLACE_STORAGE_CAP } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { EMarketplaceStorageError } from "../errors";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import { createCappedFileStorage } from "./capped";
import { createLocalFileStorage } from "./local";
import {
	fitsStorageCap,
	projectedStorageBytes,
	storageGigabytes,
} from "./quota";
import type { TMarketplaceFileStorage } from "./types";
import { readStorageUsage, readStoredBytes } from "./usage";

const TEST_CAP_BYTES = 100;
const TEMP_PREFIX = "weaveward-storage-cap-";
const CONTENT_TYPE = "application/zip";
const KEY = {
	FIRST: "products/shop/source-a.zip",
	SECOND: "products/shop/source-b.zip",
} as const;

type TCappedSetup = {
	db: TMarketplaceDatabase;
	storage: TMarketplaceFileStorage;
};

const openCapped = async (): Promise<TCappedSetup> => {
	const db = await openMarketplaceTestDatabase();
	const backing = createLocalFileStorage(
		await mkdtemp(path.join(tmpdir(), TEMP_PREFIX)),
	);
	const storage = createCappedFileStorage(
		backing,
		(): Promise<TMarketplaceDatabase> => Promise.resolve(db),
		(): number => TEST_NOW,
		TEST_CAP_BYTES,
	);
	return { db, storage };
};

const putSized = (
	storage: TMarketplaceFileStorage,
	key: string,
	size: number,
): Promise<unknown> =>
	storage.put({ key, contentType: CONTENT_TYPE, bytes: new Uint8Array(size) });

describe("storage cap arithmetic", (): void => {
	it("sets the cap to 9.6 GiB", (): void => {
		expect(MARKETPLACE_STORAGE_CAP.BYTES).toBe(Math.floor(9.6 * 1024 ** 3));
		expect(storageGigabytes(MARKETPLACE_STORAGE_CAP.BYTES)).toBe(9.6);
	});

	it("projects the total without the replaced key", (): void => {
		expect(
			projectedStorageBytes({ totalBytes: 500, existingBytes: 0 }, 40),
		).toBe(540);
		expect(
			projectedStorageBytes({ totalBytes: 500, existingBytes: 200 }, 50),
		).toBe(350);
	});

	it("allows a total equal to the cap and refuses one byte more", (): void => {
		expect(fitsStorageCap(MARKETPLACE_STORAGE_CAP.BYTES)).toBe(true);
		expect(fitsStorageCap(MARKETPLACE_STORAGE_CAP.BYTES + 1)).toBe(false);
		expect(fitsStorageCap(100, 100)).toBe(true);
		expect(fitsStorageCap(101, 100)).toBe(false);
	});
});

describe("capped file storage", (): void => {
	it("records stored objects and their sizes", async (): Promise<void> => {
		const setup = await openCapped();
		await putSized(setup.storage, KEY.FIRST, 60);
		expect(await readStoredBytes(setup.db)).toBe(60);
		expect(await readStorageUsage(setup.db, KEY.FIRST)).toEqual({
			totalBytes: 60,
			existingBytes: 60,
		});
		expect((await setup.storage.head(KEY.FIRST))?.size).toBe(60);
	});

	it("refuses an upload that would pass the cap", async (): Promise<void> => {
		const setup = await openCapped();
		await putSized(setup.storage, KEY.FIRST, 60);
		const refused = putSized(setup.storage, KEY.SECOND, 41);
		await expect(refused).rejects.toBeInstanceOf(EMarketplaceStorageError);
		await expect(refused).rejects.toMatchObject({
			code: ERROR_CODE.STORAGE_FULL,
			status: HTTP_STATUS.INSUFFICIENT_STORAGE,
		});
		expect(await setup.storage.head(KEY.SECOND)).toBeNull();
		expect(await readStoredBytes(setup.db)).toBe(60);
		await putSized(setup.storage, KEY.SECOND, 40);
		expect(await readStoredBytes(setup.db)).toBe(TEST_CAP_BYTES);
	});

	it("counts only the size change when a key is replaced", async (): Promise<void> => {
		const setup = await openCapped();
		await putSized(setup.storage, KEY.FIRST, 60);
		await putSized(setup.storage, KEY.FIRST, 90);
		expect(await readStoredBytes(setup.db)).toBe(90);
		await expect(putSized(setup.storage, KEY.SECOND, 20)).rejects.toMatchObject(
			{ status: HTTP_STATUS.INSUFFICIENT_STORAGE },
		);
		await expect(
			putSized(setup.storage, KEY.FIRST, 101),
		).rejects.toBeInstanceOf(EMarketplaceStorageError);
		await putSized(setup.storage, KEY.FIRST, 80);
		await putSized(setup.storage, KEY.SECOND, 20);
		expect(await readStoredBytes(setup.db)).toBe(TEST_CAP_BYTES);
	});

	it("frees the space of deleted objects", async (): Promise<void> => {
		const setup = await openCapped();
		await putSized(setup.storage, KEY.FIRST, 90);
		await setup.storage.delete(KEY.FIRST);
		expect(await readStoredBytes(setup.db)).toBe(0);
		expect(await setup.storage.head(KEY.FIRST)).toBeNull();
		await putSized(setup.storage, KEY.SECOND, TEST_CAP_BYTES);
		expect(await readStoredBytes(setup.db)).toBe(TEST_CAP_BYTES);
	});
});
