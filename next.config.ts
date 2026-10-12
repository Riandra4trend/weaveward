import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";
import type { Header, Redirect } from "next/dist/lib/load-custom-routes";
import { securityHeaders } from "./src/lib/http/security-headers";
import {
	seoHeaders,
	seoRedirects,
	seoRewrites,
	type TRewriteRules,
} from "./src/lib/seo/routing";
import { HTML_LIMITED_BOTS } from "./src/shared/crawlers";

const CLOUDFLARE_BINDINGS_ENABLED = "1";
const PRODUCTION = "production";
const ALL_PATHS = "/:path*";
const TAILWIND_ENTRY = "globals.css";
const TAILWIND_LOADER = "@tailwindcss/turbopack";
const STYLESHEET_TYPE = "*.css";

if (process.env.USE_CLOUDFLARE_BINDINGS === CLOUDFLARE_BINDINGS_ENABLED) {
	initOpenNextCloudflareForDev();
}

const production = process.env.NODE_ENV === PRODUCTION;

const nextConfig: NextConfig = {
	poweredByHeader: false,
	htmlLimitedBots: HTML_LIMITED_BOTS,
	headers: async (): Promise<Header[]> => [
		{ source: ALL_PATHS, headers: securityHeaders(production) },
		...seoHeaders(),
	],
	redirects: async (): Promise<Redirect[]> => seoRedirects(),
	rewrites: async (): Promise<TRewriteRules> => seoRewrites(),
	turbopack: {
		rules: {
			[TAILWIND_ENTRY]: {
				loaders: [TAILWIND_LOADER],
				as: STYLESHEET_TYPE,
			},
		},
	},
};

export default nextConfig;
