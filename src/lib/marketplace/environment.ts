import "server-only";
import { G } from "@mobily/ts-belt";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TMarketplaceDatabase } from "./database/types";
import { marketplaceUnavailable } from "./errors";
import type { TMarketplaceBucket } from "./storage/types";

export type TMarketplaceEnvironment = {
	LEADS_DB?: TMarketplaceDatabase;
	MARKETPLACE_FILES?: TMarketplaceBucket;
	MIDTRANS_SERVER_KEY?: string;
	MIDTRANS_SIGNATURE_SECRET_KEY?: string;
	MIDTRANS_SIGNATURE_SECRET_KEY_PREVIOUS?: string;
	MIDTRANS_CLIENT_KEY?: string;
	MIDTRANS_ENVIRONMENT?: string;
	MIDTRANS_DANA_ENABLED?: string;
	RESEND_API_KEY?: string;
	MARKETPLACE_EMAIL_FROM?: string;
	MARKETPLACE_NOTIFICATION_EMAIL?: string;
	MARKETPLACE_DOWNLOAD_SECRET?: string;
	MARKETPLACE_ORDER_SECRET?: string;
	MARKETPLACE_DATA_DIR?: string;
	MARKETPLACE_FILES_DIR?: string;
	MARKETPLACE_TEMPLATE_PREVIEWS_LIVE?: string;
	NEXT_PUBLIC_SITE_URL?: string;
	TRUST_PROXY?: string;
};

export type TMarketplaceRuntime = {
	cloudflare: boolean;
	env: TMarketplaceEnvironment;
};

const WORKERS_USER_AGENT = "Cloudflare-Workers";

const insideWorkers = (): boolean =>
	G.isNotNullable(globalThis.navigator) &&
	globalThis.navigator.userAgent === WORKERS_USER_AGENT;

export const marketplaceEnvironment = (): TMarketplaceRuntime => {
	try {
		return {
			cloudflare: true,
			env: getCloudflareContext().env as TMarketplaceEnvironment,
		};
	} catch (cause) {
		if (insideWorkers()) {
			throw marketplaceUnavailable(
				MARKETPLACE_MESSAGE.ERROR.RUNTIME_UNAVAILABLE,
				cause,
			);
		}
		return { cloudflare: false, env: process.env as TMarketplaceEnvironment };
	}
};
