import { describe, expect, it } from "vitest";
import { INDUSTRY_BY_SLUG } from "@/content/industries";
import { INDUSTRY_SLUG } from "@/content/types";
import {
	industryContactHref,
	industryCtaTitle,
	industryEyebrow,
	industryPanelDescription,
	industryTitle,
} from "./industry-copy";

describe("industry copy", (): void => {
	it("builds the page title, eyebrow and contact link", (): void => {
		const industry = INDUSTRY_BY_SLUG[INDUSTRY_SLUG.FOOD_BEVERAGE];
		expect(industryTitle(industry)).toBe("Food & beverage Solutions");
		expect(industryEyebrow(industry)).toBe("Solutions for food & beverage");
		expect(industryContactHref(industry)).toBe(
			"/contact?industry=food-beverage",
		);
	});

	it("names the industry mid-sentence", (): void => {
		const industry = INDUSTRY_BY_SLUG[INDUSTRY_SLUG.RETAIL];
		expect(industryPanelDescription(industry)).toBe(
			"Purpose-built tools for the people and processes behind retail.",
		);
		expect(industryCtaTitle(industry)).toBe(
			"A better next step for your retail business.",
		);
	});
});
