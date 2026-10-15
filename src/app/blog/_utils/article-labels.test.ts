import { describe, expect, it } from "vitest";
import {
	articleCountLabel,
	pageLabel,
	removeTagLabel,
	resultLabel,
	serviceLabel,
} from "./article-labels";

describe("article labels", (): void => {
	it("words the result count in articles", (): void => {
		expect(resultLabel(1, "")).toBe("1 article");
		expect(resultLabel(72, "")).toBe("72 articles");
		expect(resultLabel(3, "ai")).toBe("3 articles found");
		expect(articleCountLabel(1)).toBe("1 article");
		expect(articleCountLabel(14)).toBe("14 articles");
	});

	it("keeps the accessible names of filter and page controls", (): void => {
		expect(removeTagLabel("AI")).toBe("Remove AI tag filter");
		expect(serviceLabel("data-analytics-dashboards")).toBe(
			"data analytics dashboards",
		);
		expect(pageLabel(4)).toBe("Page 4");
	});
});
