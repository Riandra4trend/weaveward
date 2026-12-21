import "server-only";
import { marketplaceDatabase } from "../database";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceMailer } from "../email/send";
import { marketplaceSiteOrigin } from "../email/site-url";
import type { TMarketplaceMailer } from "../email/types";

export type TAuthDeps = {
	db: TMarketplaceDatabase;
	mailer: TMarketplaceMailer;
	siteOrigin: string;
};

export const authDeps = async (): Promise<TAuthDeps> => ({
	db: await marketplaceDatabase(),
	mailer: marketplaceMailer(),
	siteOrigin: marketplaceSiteOrigin(),
});
