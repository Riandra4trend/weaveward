import { logger } from "@/lib/logger";
import { MARKETPLACE_LOG_EVENT, MARKETPLACE_STORAGE_CAP } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceStorageFull } from "../errors";
import { requireFileKey } from "./key";
import {
	fitsStorageCap,
	projectedStorageBytes,
	storageGigabytes,
} from "./quota";
import type {
	TMarketplaceFileInfo,
	TMarketplaceFileStorage,
	TMarketplaceFileUpload,
} from "./types";
import {
	readStorageUsage,
	recordStoredObject,
	removeStoredObject,
} from "./usage";

export const createCappedFileStorage = (
	storage: TMarketplaceFileStorage,
	database: () => Promise<TMarketplaceDatabase>,
	clock: () => number,
	capBytes: number = MARKETPLACE_STORAGE_CAP.BYTES,
): TMarketplaceFileStorage => ({
	put: async (
		upload: TMarketplaceFileUpload,
	): Promise<TMarketplaceFileInfo> => {
		const key = requireFileKey(upload.key);
		const db = await database();
		const usage = await readStorageUsage(db, key);
		const projectedBytes = projectedStorageBytes(usage, upload.bytes.length);
		if (!fitsStorageCap(projectedBytes, capBytes)) {
			logger.warn(MARKETPLACE_LOG_EVENT.STORAGE_CAP_REACHED, {
				key,
				size: upload.bytes.length,
				storedBytes: usage.totalBytes,
				projectedBytes,
				capBytes,
			});
			throw marketplaceStorageFull(storageGigabytes(capBytes));
		}
		const stored = await storage.put({ ...upload, key });
		await recordStoredObject(db, stored.key, stored.size, clock());
		return stored;
	},
	get: storage.get,
	head: storage.head,
	delete: async (key: string): Promise<void> => {
		await storage.delete(key);
		await removeStoredObject(await database(), key);
	},
});
