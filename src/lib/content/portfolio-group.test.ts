import {
	PORTFOLIO_GROUP,
	PORTFOLIO_GROUPS,
	type TPortfolioGroup,
} from "@/content/case-study-types";
import { describe, expect, it } from "vitest";
import { portfolioGroup } from "./portfolio-group";

describe("portfolioGroup", (): void => {
	it("lists the five groups in their fixed display order", (): void => {
		expect(PORTFOLIO_GROUPS).toEqual([
			PORTFOLIO_GROUP.ECOMMERCE,
			PORTFOLIO_GROUP.TRAVEL_BOOKING,
			PORTFOLIO_GROUP.BUSINESS_WEBSITES,
			PORTFOLIO_GROUP.THREE_D_EXPERIENCES,
			PORTFOLIO_GROUP.BUSINESS_SYSTEMS,
		]);
	});

	it.each([...PORTFOLIO_GROUPS])(
		"keeps the known group %s",
		(group: TPortfolioGroup): void => {
			expect(portfolioGroup(group)).toBe(group);
		},
	);

	it.each(["E-commerce", "ecommerce", "", 3, undefined])(
		"drops the unknown value %s",
		(value: unknown): void => {
			expect(portfolioGroup(value)).toBeUndefined();
		},
	);
});
