import { FALLBACK_CONTENT_TYPE, requireFileKey } from "./key";
import type {
	TMarketplaceBucket,
	TMarketplaceBucketObject,
	TMarketplaceFile,
	TMarketplaceFileInfo,
	TMarketplaceFileStorage,
	TMarketplaceFileUpload,
} from "./types";

const fileInfo = (
	key: string,
	object: TMarketplaceBucketObject,
): TMarketplaceFileInfo => ({
	key,
	contentType: object.httpMetadata?.contentType || FALLBACK_CONTENT_TYPE,
	size: object.size,
});

export const createR2FileStorage = (
	bucket: TMarketplaceBucket,
): TMarketplaceFileStorage => ({
	put: async (
		upload: TMarketplaceFileUpload,
	): Promise<TMarketplaceFileInfo> => {
		const key = requireFileKey(upload.key);
		await bucket.put(key, upload.bytes, {
			httpMetadata: { contentType: upload.contentType },
		});
		return { key, contentType: upload.contentType, size: upload.bytes.length };
	},
	get: async (key: string): Promise<TMarketplaceFile | null> => {
		const object = await bucket.get(requireFileKey(key));
		return object ? { ...fileInfo(key, object), body: object.body } : null;
	},
	head: async (key: string): Promise<TMarketplaceFileInfo | null> => {
		const object = await bucket.head(requireFileKey(key));
		return object ? fileInfo(key, object) : null;
	},
	delete: (key: string): Promise<void> => bucket.delete(requireFileKey(key)),
});
