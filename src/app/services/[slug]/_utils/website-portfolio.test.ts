import {
	PORTFOLIO_GROUP,
	type TPortfolioGroup,
} from "@/content/case-study-types";
import {
	SERVICE_SLUG,
	type TCaseStudy,
	type TServiceSlug,
} from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	type TPortfolioGroupView,
	websitePortfolio,
} from "./website-portfolio";

const study = (
	slug: string,
	services: TServiceSlug[],
	portfolioGroup?: TPortfolioGroup,
): TCaseStudy => ({ slug, services, portfolioGroup }) as TCaseStudy;

const slugs = (group: TPortfolioGroupView): readonly string[] =>
	A.map(group.studies, (item: TCaseStudy): string => item.slug);

describe("websitePortfolio", (): void => {
	it("groups website studies in the fixed group order and keeps study order inside a group", (): void => {
		const groups = websitePortfolio([
			study(
				"crm",
				[SERVICE_SLUG.WEBSITE_DEVELOPMENT],
				PORTFOLIO_GROUP.BUSINESS_SYSTEMS,
			),
			study(
				"dental",
				[SERVICE_SLUG.WEBSITE_DEVELOPMENT],
				PORTFOLIO_GROUP.BUSINESS_WEBSITES,
			),
			study(
				"shop-b",
				[SERVICE_SLUG.WEBSITE_DEVELOPMENT],
				PORTFOLIO_GROUP.ECOMMERCE,
			),
			study("untagged", [SERVICE_SLUG.WEBSITE_DEVELOPMENT]),
			study(
				"shop-a",
				[SERVICE_SLUG.WEBSITE_DEVELOPMENT],
				PORTFOLIO_GROUP.ECOMMERCE,
			),
			study("app", [SERVICE_SLUG.WEB_APPS], PORTFOLIO_GROUP.ECOMMERCE),
		]);
		expect(
			A.map(groups, (group: TPortfolioGroupView): string => group.label),
		).toEqual([
			SERVICE_MESSAGE.PORTFOLIO_GROUP_ECOMMERCE,
			SERVICE_MESSAGE.PORTFOLIO_GROUP_BUSINESS_WEBSITES,
			SERVICE_MESSAGE.PORTFOLIO_GROUP_BUSINESS_SYSTEMS,
			SERVICE_MESSAGE.PORTFOLIO_GROUP_OTHER,
		]);
		expect(slugs(groups[0])).toEqual(["shop-b", "shop-a"]);
		expect(slugs(groups[3])).toEqual(["untagged"]);
	});

	it("is empty when no study offers website development", (): void => {
		expect(
			websitePortfolio([
				study("app", [SERVICE_SLUG.WEB_APPS], PORTFOLIO_GROUP.ECOMMERCE),
			]),
		).toEqual([]);
	});
});
