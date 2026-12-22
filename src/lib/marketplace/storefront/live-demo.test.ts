import { describe, expect, it } from "vitest";
import { visibleLiveDemoUrl } from "./live-demo";

const TEMPLATE_URL = "https://templates.weaveward.com/teduh/";
const SHOWCASE_URL = "https://rukisa.example.com/";

describe("visibleLiveDemoUrl", () => {
	it("hides template previews until they are live", () => {
		expect(visibleLiveDemoUrl(TEMPLATE_URL, false)).toBeNull();
		expect(visibleLiveDemoUrl(TEMPLATE_URL, true)).toBe(TEMPLATE_URL);
	});

	it("keeps other live demos and missing urls", () => {
		expect(visibleLiveDemoUrl(SHOWCASE_URL, false)).toBe(SHOWCASE_URL);
		expect(visibleLiveDemoUrl(null, false)).toBeNull();
	});
});
