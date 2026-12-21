import { openMemorySqlite } from "./database/local";
import { sqliteMarketplaceDatabase } from "./database/sqlite";
import type { TMarketplaceDatabase } from "./database/types";

export const TEST_NOW = 1_767_225_600_000;

export const openMarketplaceTestDatabase =
	async (): Promise<TMarketplaceDatabase> =>
		sqliteMarketplaceDatabase(await openMemorySqlite(process.cwd(), TEST_NOW));
