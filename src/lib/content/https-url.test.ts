import { describe, expect, it } from "vitest";
import { httpsUrl } from "./https-url";

const DEMO = "https://riandra4trend.github.io/weaveward-showcase/demo/";

describe("httpsUrl", (): void => {
	it("keeps a trimmed https URL as written", (): void => {
		expect(httpsUrl(DEMO)).toBe(DEMO);
		expect(httpsUrl(` ${DEMO} `)).toBe(DEMO);
		expect(
			httpsUrl("https://github.com/Riandra4trend/weaveward-showcase"),
		).toBe("https://github.com/Riandra4trend/weaveward-showcase");
	});

	it.each([
		"http://riandra4trend.github.io/weaveward-showcase/demo/",
		"javascript:alert(1)",
		"//riandra4trend.github.io/demo/",
		"/work/demo",
		"https://user:secret@example.com/",
		"https://example .com/",
		"https://",
		"",
		42,
		undefined,
	])("drops %s", (value: unknown): void => {
		expect(httpsUrl(value)).toBeUndefined();
	});
});
