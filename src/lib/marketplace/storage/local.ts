import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { S } from "@mobily/ts-belt";
import { z } from "zod";
import { MARKETPLACE_LOCAL } from "../constants";
import { FALLBACK_CONTENT_TYPE, requireFileKey } from "./key";
import type {
	TMarketplaceFile,
	TMarketplaceFileInfo,
	TMarketplaceFileStorage,
	TMarketplaceFileUpload,
} from "./types";

const UTF8 = "utf8";
const MISSING_FILE = "ENOENT";

const metadataSchema = z.object({ contentType: z.string() });

const isMissing = (error: unknown): boolean =>
	z.object({ code: z.literal(MISSING_FILE) }).safeParse(error).success;

const filePath = (directory: string, key: string): string =>
	path.join(directory, ...S.split(requireFileKey(key), path.posix.sep));

const metadataPath = (directory: string, key: string): string =>
	`${filePath(directory, key)}${MARKETPLACE_LOCAL.METADATA_SUFFIX}`;

const readInfo = async (
	directory: string,
	key: string,
): Promise<TMarketplaceFileInfo | null> => {
	try {
		const stats = await stat(filePath(directory, key));
		const metadata = metadataSchema.safeParse(
			JSON.parse(await readFile(metadataPath(directory, key), UTF8)),
		);
		return {
			key,
			size: stats.size,
			contentType: metadata.success
				? metadata.data.contentType
				: FALLBACK_CONTENT_TYPE,
		};
	} catch (error) {
		if (isMissing(error)) {
			return null;
		}
		throw error;
	}
};

export const createLocalFileStorage = (
	directory: string,
): TMarketplaceFileStorage => ({
	put: async (
		upload: TMarketplaceFileUpload,
	): Promise<TMarketplaceFileInfo> => {
		const target = filePath(directory, upload.key);
		await mkdir(path.dirname(target), { recursive: true });
		await writeFile(target, upload.bytes);
		await writeFile(
			metadataPath(directory, upload.key),
			JSON.stringify({ contentType: upload.contentType }),
			UTF8,
		);
		return {
			key: upload.key,
			contentType: upload.contentType,
			size: upload.bytes.length,
		};
	},
	get: async (key: string): Promise<TMarketplaceFile | null> => {
		const info = await readInfo(directory, key);
		if (!info) {
			return null;
		}
		const bytes = await readFile(filePath(directory, key));
		return { ...info, body: new Blob([bytes]).stream() };
	},
	head: (key: string): Promise<TMarketplaceFileInfo | null> =>
		readInfo(directory, key),
	delete: async (key: string): Promise<void> => {
		await rm(filePath(directory, key), { force: true });
		await rm(metadataPath(directory, key), { force: true });
	},
});
