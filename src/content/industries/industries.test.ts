import { A, D } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { isServiceSlug } from "@/content/services";
import {
	INDUSTRY_SLUG,
	INDUSTRY_SLUGS,
	type TIndustry,
	type TIndustrySolution,
} from "@/content/types";
import {
	getIndustry,
	INDUSTRY_BY_SLUG,
	industries,
	isIndustrySlug,
} from "./index";

describe("industries", (): void => {
	it("lists one industry per slug in the shared slug order", (): void => {
		expect(
			A.map(industries, (industry: TIndustry): string => industry.slug),
		).toEqual([...INDUSTRY_SLUGS]);
		expect(D.keys(INDUSTRY_BY_SLUG)).toEqual([...INDUSTRY_SLUGS]);
	});

	it("keys every industry by its own slug", (): void => {
		A.forEach(INDUSTRY_SLUGS, (slug: string): void => {
			expect(getIndustry(slug)?.slug).toBe(slug);
		});
	});

	it("rejects unknown slugs", (): void => {
		expect(getIndustry("unknown-industry")).toBeUndefined();
		expect(isIndustrySlug("unknown-industry")).toBe(false);
		expect(isIndustrySlug(INDUSTRY_SLUG.RETAIL)).toBe(true);
	});

	it("points every solution and service tag at a known service", (): void => {
		A.forEach(industries, (industry: TIndustry): void => {
			expect(A.every(industry.services, isServiceSlug)).toBe(true);
			expect(
				A.every(industry.solutions, (solution: TIndustrySolution): boolean =>
					isServiceSlug(solution.service),
				),
			).toBe(true);
		});
	});
});
