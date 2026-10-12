import type { TIndustry } from "@/content/types";
import { SCHEMA_TYPE, type TSchemaNode } from "@/lib/seo/schema/constants";
import { pageJsonLd } from "@/lib/seo/schema/web-page";
import { industryPath } from "@/shared/routes";
import { industryTitle } from "./industry-copy";

export const industryJsonLd = (industry: TIndustry): TSchemaNode =>
	pageJsonLd({
		type: SCHEMA_TYPE.WEB_PAGE,
		path: industryPath(industry.slug),
		name: industryTitle(industry),
		description: industry.summary,
		breadcrumb: true,
		about: {
			"@type": SCHEMA_TYPE.THING,
			name: industry.name,
			description: industry.intro,
		},
	});
