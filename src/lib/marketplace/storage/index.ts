import "server-only";
import path from "node:path";
import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_LOCAL } from "../constants";
import { marketplaceEnvironment } from "../environment";
import { marketplaceUnavailable } from "../errors";
import { createLocalFileStorage } from "./local";
import { createR2FileStorage } from "./r2";
import type { TMarketplaceFileStorage } from "./types";

export { fileKeySchema, requireFileKey, type TMarketplaceFileKey } from "./key";
export { createLocalFileStorage } from "./local";
export { createR2FileStorage } from "./r2";
export type {
	TMarketplaceBucket,
	TMarketplaceFile,
	TMarketplaceFileInfo,
	TMarketplaceFileStorage,
	TMarketplaceFileUpload,
} from "./types";

export const localFilesDirectory = (configured: string | undefined): string =>
	configured ||
	A.join(
		[
			process.cwd(),
			MARKETPLACE_LOCAL.DATA_FOLDER,
			MARKETPLACE_LOCAL.FILES_FOLDER,
		],
		path.sep,
	);

export const marketplaceFileStorage = (): TMarketplaceFileStorage => {
	const runtime = marketplaceEnvironment();
	if (runtime.env.MARKETPLACE_FILES) {
		return createR2FileStorage(runtime.env.MARKETPLACE_FILES);
	}
	if (runtime.cloudflare) {
		throw marketplaceUnavailable(
			MARKETPLACE_MESSAGE.ERROR.FILES_NOT_CONFIGURED,
		);
	}
	return createLocalFileStorage(
		localFilesDirectory(runtime.env.MARKETPLACE_FILES_DIR),
	);
};
