import { A, D } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { isIndustrySlug } from "@/content/industries";
import { SERVICE_SLUG, SERVICE_SLUGS, type TService } from "@/content/types";
import { getService, isServiceSlug, SERVICE_BY_SLUG, services } from "./index";

describe("services", (): void => {
	it("lists one service per slug in the shared slug order", (): void => {
		expect(
			A.map(services, (service: TService): string => service.slug),
		).toEqual([...SERVICE_SLUGS]);
		expect(D.keys(SERVICE_BY_SLUG)).toEqual([...SERVICE_SLUGS]);
	});

	it("keys every service by its own slug", (): void => {
		A.forEach(SERVICE_SLUGS, (slug: string): void => {
			expect(getService(slug)?.slug).toBe(slug);
		});
	});

	it("rejects unknown slugs", (): void => {
		expect(getService("unknown-service")).toBeUndefined();
		expect(isServiceSlug("unknown-service")).toBe(false);
		expect(isServiceSlug(SERVICE_SLUG.WEB_APPS)).toBe(true);
	});

	it("links only to known industries and always answers questions", (): void => {
		A.forEach(services, (service: TService): void => {
			expect(A.every(service.industries, isIndustrySlug)).toBe(true);
			expect(A.isNotEmpty(service.faqs)).toBe(true);
			expect(A.isNotEmpty(service.problems)).toBe(true);
		});
	});
});
