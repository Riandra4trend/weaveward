import { describe, expect, it } from "vitest";
import {
	DELIVERABLE_KIND,
	deliverableKey,
	FILE_VERSION_LENGTH,
	fileVersion,
	isProductDeliverableKey,
	showcaseSlugFromSource,
} from "./files";

const SHOWCASE =
	"https://github.com/Riandra4trend/weaveward-showcase/tree/main";
const HASH = "ABCDEF0123456789abcdef0123456789abcdef0123456789abcdef0123456789";

describe("showcaseSlugFromSource", () => {
	it("maps site and app folders to the showcase slug", () => {
		expect(showcaseSlugFromSource(`${SHOWCASE}/sites/arang-dining`)).toBe(
			"arang-dining",
		);
		expect(showcaseSlugFromSource(`${SHOWCASE}/apps/hollm/`)).toBe("hollm");
	});

	it("rejects other repositories, folders and missing urls", () => {
		expect(showcaseSlugFromSource(null)).toBeNull();
		expect(
			showcaseSlugFromSource(
				"https://github.com/someone/else/tree/main/sites/x",
			),
		).toBeNull();
		expect(showcaseSlugFromSource(`${SHOWCASE}/packages/arang`)).toBeNull();
		expect(showcaseSlugFromSource(`${SHOWCASE}/sites/arang/src`)).toBeNull();
	});
});

describe("deliverableKey", () => {
	it("versions keys by the content hash prefix", () => {
		expect(fileVersion(HASH)).toHaveLength(FILE_VERSION_LENGTH);
		expect(deliverableKey("seri-skin", DELIVERABLE_KIND.SOURCE, HASH)).toBe(
			"products/seri-skin/source-vabcdef012345.zip",
		);
		expect(deliverableKey("seri-skin", DELIVERABLE_KIND.DESIGN, HASH)).toBe(
			"products/seri-skin/design-vabcdef012345.fig",
		);
	});

	it("gives identical bytes the same key and different bytes a new one", () => {
		const other = `0${HASH.slice(1)}`;
		expect(deliverableKey("lekuk", DELIVERABLE_KIND.SOURCE, HASH)).toBe(
			deliverableKey("lekuk", DELIVERABLE_KIND.SOURCE, HASH),
		);
		expect(deliverableKey("lekuk", DELIVERABLE_KIND.SOURCE, other)).not.toBe(
			deliverableKey("lekuk", DELIVERABLE_KIND.SOURCE, HASH),
		);
	});

	it("refuses short or non hex hashes and invalid slugs", () => {
		expect(() => fileVersion("abc")).toThrow();
		expect(() => fileVersion("zzzzzzzzzzzzzzzz")).toThrow();
		expect(() =>
			deliverableKey("Bad Slug", DELIVERABLE_KIND.SOURCE, HASH),
		).toThrow();
	});

	it("only treats keys under the product folder as replaceable", () => {
		expect(
			isProductDeliverableKey("lekuk", "products/lekuk/source-v1.zip"),
		).toBe(true);
		expect(
			isProductDeliverableKey("lekuk", "products/lekuk-two/source-v1.zip"),
		).toBe(false);
		expect(isProductDeliverableKey("lekuk", null)).toBe(false);
	});
});
