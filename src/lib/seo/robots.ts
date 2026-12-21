import { absoluteUrl } from "@/content/site";
import { NAMED_CRAWLERS } from "@/shared/crawlers";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import type { MetadataRoute } from "next";

export type TRobotsRule = Extract<
	MetadataRoute.Robots["rules"],
	unknown[]
>[number];

export const ALL_USER_AGENTS = "*";

export const CONTENT_SIGNAL = {
	DIRECTIVE: "Content-Signal",
	VALUE: "search=yes, ai-input=yes, ai-train=yes",
} as const;

export const ROBOTS_ALLOW: readonly string[] = [
	ROUTE.HOME,
	ROUTE.API_CMS_MEDIA,
];

export const ROBOTS_DISALLOW: readonly string[] = [
	ROUTE.ADMIN,
	ROUTE.API,
	ROUTE.CONTACT_THANK_YOU,
	ROUTE.HEALTH,
	ROUTE.MARKETPLACE_CART,
	ROUTE.MARKETPLACE_CHECKOUT,
	ROUTE.MARKETPLACE_ORDERS,
	ROUTE.MARKETPLACE_ACCOUNT,
	ROUTE.API_MARKETPLACE,
];

export const robotsRule = (userAgent: string): TRobotsRule => ({
	userAgent,
	allow: [...ROBOTS_ALLOW],
	disallow: [...ROBOTS_DISALLOW],
	other: { [CONTENT_SIGNAL.DIRECTIVE]: CONTENT_SIGNAL.VALUE },
});

export const robotsFile = (): MetadataRoute.Robots => ({
	rules: [robotsRule(ALL_USER_AGENTS), ...A.map(NAMED_CRAWLERS, robotsRule)],
	sitemap: [absoluteUrl(ROUTE.SITEMAP), absoluteUrl(ROUTE.RSS)],
});
