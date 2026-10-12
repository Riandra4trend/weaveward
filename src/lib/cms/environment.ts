import "server-only";
import { G } from "@mobily/ts-belt";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { CMS_MESSAGE } from "@/messages";
import { cmsUnavailable } from "./error";
import type { TCmsDatabase } from "./store/types";

export type TCmsEnvironment = {
	LEADS_DB?: TCmsDatabase;
	CMS_PASSWORD_HASH?: string;
	CMS_SESSION_SECRET?: string;
	NEXT_PUBLIC_SITE_URL?: string;
	TRUST_PROXY?: string;
};

export type TCmsRuntime = {
	cloudflare: boolean;
	env: TCmsEnvironment;
};

export const TRUST_PROXY_ENABLED = "true";

const WORKERS_USER_AGENT = "Cloudflare-Workers";

const PRODUCTION = "production";

const insideWorkers = (): boolean =>
	G.isNotNullable(globalThis.navigator) &&
	globalThis.navigator.userAgent === WORKERS_USER_AGENT;

export const isProductionNode = (): boolean =>
	process.env.NODE_ENV === PRODUCTION;

export const cmsEnvironment = (): TCmsRuntime => {
	try {
		return {
			cloudflare: true,
			env: getCloudflareContext().env as TCmsEnvironment,
		};
	} catch (cause) {
		if (insideWorkers()) {
			throw cmsUnavailable(CMS_MESSAGE.ERROR.RUNTIME_UNAVAILABLE, cause);
		}
		return { cloudflare: false, env: process.env as TCmsEnvironment };
	}
};
