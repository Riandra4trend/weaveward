export type TMarketplaceBucketObject = {
	size: number;
	httpMetadata?: { contentType?: string };
};

export type TMarketplaceBucketBody = TMarketplaceBucketObject & {
	body: ReadableStream<Uint8Array>;
};

export type TMarketplaceBucket = {
	put: (
		key: string,
		value: Uint8Array,
		options: { httpMetadata: { contentType: string } },
	) => Promise<unknown>;
	get: (key: string) => Promise<TMarketplaceBucketBody | null>;
	head: (key: string) => Promise<TMarketplaceBucketObject | null>;
	delete: (key: string) => Promise<void>;
};

export type TMarketplaceFileInfo = {
	key: string;
	contentType: string;
	size: number;
};

export type TMarketplaceFile = TMarketplaceFileInfo & {
	body: ReadableStream<Uint8Array>;
};

export type TMarketplaceFileUpload = {
	key: string;
	contentType: string;
	bytes: Uint8Array;
};

export type TMarketplaceFileStorage = {
	put: (upload: TMarketplaceFileUpload) => Promise<TMarketplaceFileInfo>;
	get: (key: string) => Promise<TMarketplaceFile | null>;
	head: (key: string) => Promise<TMarketplaceFileInfo | null>;
	delete: (key: string) => Promise<void>;
};
