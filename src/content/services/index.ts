import { A } from "@mobily/ts-belt";
import {
	SERVICE_SLUG,
	SERVICE_SLUGS,
	type TService,
	type TServiceSlug,
} from "@/content/types";
import { aiSolutionsService } from "./ai-solutions";
import { businessSystemsService } from "./business-systems";
import { computerVisionService } from "./computer-vision";
import { dataAnalyticsDashboardsService } from "./data-analytics-dashboards";
import { dedicatedDevelopmentTeamService } from "./dedicated-development-team";
import { itConsultingService } from "./it-consulting";
import { mobileAppsService } from "./mobile-apps";
import { webAppsService } from "./web-apps";
import { websiteDevelopmentService } from "./website-development";

export const SERVICE_BY_SLUG: Readonly<Record<TServiceSlug, TService>> = {
	[SERVICE_SLUG.WEB_APPS]: webAppsService,
	[SERVICE_SLUG.WEBSITE_DEVELOPMENT]: websiteDevelopmentService,
	[SERVICE_SLUG.MOBILE_APPS]: mobileAppsService,
	[SERVICE_SLUG.BUSINESS_SYSTEMS]: businessSystemsService,
	[SERVICE_SLUG.AI_SOLUTIONS]: aiSolutionsService,
	[SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS]: dataAnalyticsDashboardsService,
	[SERVICE_SLUG.COMPUTER_VISION]: computerVisionService,
	[SERVICE_SLUG.IT_CONSULTING]: itConsultingService,
	[SERVICE_SLUG.DEDICATED_DEVELOPMENT_TEAM]: dedicatedDevelopmentTeamService,
};

export const services: readonly TService[] = A.map(
	SERVICE_SLUGS,
	(slug: TServiceSlug): TService => SERVICE_BY_SLUG[slug],
);

export const isServiceSlug = (slug: string): slug is TServiceSlug =>
	A.includes(SERVICE_SLUGS, slug);

export const getService = (slug: string): TService | undefined =>
	isServiceSlug(slug) ? SERVICE_BY_SLUG[slug] : undefined;
