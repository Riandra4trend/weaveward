import { describe, expect, it } from "vitest";
import {
	DELIVERY_KIND,
	ENTITLEMENT_KIND,
	MARKETPLACE_EMAIL_ATTACHMENT_LIMIT_BYTES,
	PURCHASE_OPTION,
} from "./constants";
import {
	deliveryKindFor,
	emailAttachmentPlan,
	entitlementKindsFor,
	productFile,
} from "./delivery-files";

const PRODUCT = {
	designObjectKey: "products/shop/design.fig",
	designFileSize: 4_000_000,
	sourceObjectKey: "products/shop/source.zip",
	sourceFileSize: 12_000_000,
};

describe("delivery files", (): void => {
	it("maps options to entitlement and delivery kinds", (): void => {
		expect(entitlementKindsFor(PURCHASE_OPTION.BUNDLE)).toEqual([
			ENTITLEMENT_KIND.DESIGN,
			ENTITLEMENT_KIND.SOURCE,
		]);
		expect(entitlementKindsFor(PURCHASE_OPTION.DESIGN)).toEqual([
			ENTITLEMENT_KIND.DESIGN,
		]);
		expect(deliveryKindFor(PURCHASE_OPTION.SOURCE)).toBe(
			DELIVERY_KIND.SOURCE_FILE,
		);
		expect(deliveryKindFor(PURCHASE_OPTION.BUNDLE)).toBe(DELIVERY_KIND.BUNDLE);
	});

	it("resolves uploaded files and returns null when missing", (): void => {
		expect(productFile(PRODUCT, ENTITLEMENT_KIND.DESIGN)).toEqual({
			kind: ENTITLEMENT_KIND.DESIGN,
			objectKey: PRODUCT.designObjectKey,
			size: PRODUCT.designFileSize,
		});
		expect(
			productFile(
				{ ...PRODUCT, sourceObjectKey: null },
				ENTITLEMENT_KIND.SOURCE,
			),
		).toBeNull();
	});

	it("attaches only when every size is known and the total fits 15 MB", (): void => {
		const design = productFile(PRODUCT, ENTITLEMENT_KIND.DESIGN);
		const source = productFile(PRODUCT, ENTITLEMENT_KIND.SOURCE);
		expect(MARKETPLACE_EMAIL_ATTACHMENT_LIMIT_BYTES).toBe(15 * 1024 * 1024);
		expect(design && emailAttachmentPlan([design])).toEqual({
			attach: true,
			count: 1,
			bytes: 4_000_000,
		});
		expect(design && source && emailAttachmentPlan([design, source])).toEqual({
			attach: false,
			count: 0,
			bytes: 0,
		});
		expect(
			design && emailAttachmentPlan([{ ...design, size: null }]).attach,
		).toBe(false);
		expect(emailAttachmentPlan([]).attach).toBe(false);
	});
});
