import "server-only";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceMailer } from "../email/send";
import { marketplaceSiteOrigin } from "../email/site-url";
import type { TMarketplaceMailer } from "../email/types";
import { marketplaceEnvironment } from "../environment";
import { marketplaceFileStorage } from "../storage";
import type { TMarketplaceFileStorage } from "../storage/types";

export type TFulfilmentSettings = {
	downloadSecret: string;
	orderSecret: string;
	siteOrigin: string;
	notificationEmail: string | null;
};

export type TFulfilmentDeps = {
	db: TMarketplaceDatabase;
	storage: TMarketplaceFileStorage | null;
	mailer: TMarketplaceMailer;
	settings: TFulfilmentSettings;
};

const optionalStorage = (): TMarketplaceFileStorage | null => {
	try {
		return marketplaceFileStorage();
	} catch {
		return null;
	}
};

export const fulfilmentSettings = (): TFulfilmentSettings => {
	const env = marketplaceEnvironment().env;
	return {
		downloadSecret: env.MARKETPLACE_DOWNLOAD_SECRET ?? "",
		orderSecret: env.MARKETPLACE_ORDER_SECRET ?? "",
		siteOrigin: marketplaceSiteOrigin(),
		notificationEmail: env.MARKETPLACE_NOTIFICATION_EMAIL || null,
	};
};

export const fulfilmentDeps = (db: TMarketplaceDatabase): TFulfilmentDeps => ({
	db,
	storage: optionalStorage(),
	mailer: marketplaceMailer(),
	settings: fulfilmentSettings(),
});
