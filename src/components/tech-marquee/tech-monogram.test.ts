import { describe, expect, it } from "vitest";
import { techMonogram } from "./tech-monogram";

describe("techMonogram", () => {
	it("uses up to two capital letters from the name", (): void => {
		expect(techMonogram("OpenAI")).toBe("OA");
		expect(techMonogram("Tesseract OCR")).toBe("TO");
		expect(techMonogram("Groq")).toBe("G");
		expect(techMonogram("Playwright")).toBe("P");
	});

	it("falls back to the first letter when the name has no capitals", (): void => {
		expect(techMonogram("chroma")).toBe("C");
		expect(techMonogram("  zod")).toBe("Z");
	});
});
