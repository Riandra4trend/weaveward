import { describe, expect, it } from "vitest";
import { nameInSentence } from "./name-in-sentence";

describe("nameInSentence", (): void => {
	it("lowercases ordinary words", (): void => {
		expect(nameInSentence("Web apps")).toBe("web apps");
		expect(nameInSentence("Dedicated development team")).toBe(
			"dedicated development team",
		);
	});

	it("keeps acronyms and symbols as written", (): void => {
		expect(nameInSentence("AI solutions")).toBe("AI solutions");
		expect(nameInSentence("IT consulting")).toBe("IT consulting");
		expect(nameInSentence("Food & beverage")).toBe("food & beverage");
	});
});
