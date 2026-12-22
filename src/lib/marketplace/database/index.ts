import "server-only";
import path from "node:path";
import { A } from "@mobily/ts-belt";
import { MARKETPLACE_LOCAL } from "../constants";
import { marketplaceEnvironment } from "../environment";
import { marketplaceUnavailable } from "../errors";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { openMigratedSqlite } from "./local";
import { sqliteMarketplaceDatabase } from "./sqlite";
import type { TMarketplaceDatabase } from "./types";

export type {
	TMarketplaceAllResult,
	TMarketplaceBinding,
	TMarketplaceDatabase,
	TMarketplaceRunResult,
	TMarketplaceStatement,
} from "./types";
export { sqliteMarketplaceDatabase } from "./sqlite";

const localDatabases = new Map<string, Promise<TMarketplaceDatabase>>();

export const localDataDirectory = (configured: string | undefined): string =>
	configured ||
	A.join([process.cwd(), MARKETPLACE_LOCAL.DATA_FOLDER], path.sep);

export const openLocalMarketplaceDatabase = (
	dataDirectory: string,
): Promise<TMarketplaceDatabase> => {
	const opened = localDatabases.get(dataDirectory);
	if (opened) {
		return opened;
	}
	const opening = openMigratedSqlite(
		dataDirectory,
		process.cwd(),
		Date.now(),
	).then(sqliteMarketplaceDatabase);
	localDatabases.set(dataDirectory, opening);
	opening.catch((): void => {
		localDatabases.delete(dataDirectory);
	});
	return opening;
};

export const marketplaceDatabase = (): Promise<TMarketplaceDatabase> => {
	const runtime = marketplaceEnvironment();
	if (runtime.env.LEADS_DB) {
		return Promise.resolve(runtime.env.LEADS_DB);
	}
	if (runtime.cloudflare) {
		throw marketplaceUnavailable(
			MARKETPLACE_MESSAGE.ERROR.DATABASE_NOT_CONFIGURED,
		);
	}
	return openLocalMarketplaceDatabase(
		localDataDirectory(runtime.env.MARKETPLACE_DATA_DIR),
	);
};
