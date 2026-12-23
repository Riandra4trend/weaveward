import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	DELIVERY_KIND,
	ENTITLEMENT_KIND,
	LICENSE_TIER,
	PURCHASE_OPTION,
} from "../../constants";
import type { TMarketplaceOrderItem } from "../../schema/order";
import { formatFileSize } from "../format";
import { fileDeliveryEmail, type TDeliveryEmailFile } from "./delivery";
import { productUpdateEmail } from "./notice";
import { receiptEmail, type TOrderEmailInput } from "./order";

const NOW = Date.UTC(2026, 11, 23, 7, 42);
const NUMBER = "WW-20261223-AB12CD";
const COPY = MARKETPLACE_MESSAGE.EMAIL;
const DELIVERY = MARKETPLACE_MESSAGE.EMAIL_DELIVERY;

const item = (name: string, total: number): TMarketplaceOrderItem => ({
	id: `item-${name}`,
	orderId: "order",
	productId: `product-${name}`,
	productSlug: name,
	productName: name,
	option: PURCHASE_OPTION.DESIGN,
	licenseTier: LICENSE_TIER.COMMERCIAL,
	licenseName: "Commercial",
	multiplierBp: 15_000,
	basePriceIdr: total,
	unitPriceIdr: total,
	quantity: 1,
	lineTotalIdr: total,
	createdAt: NOW,
});

const order = (discountIdr: number): TOrderEmailInput => ({
	name: "Ayu",
	orderNumber: NUMBER,
	items: [item("Bonang <b>", 450_000), item("Komuta", 1_250_000)],
	subtotalIdr: 1_700_000,
	discountIdr,
	totalIdr: 1_700_000 - discountIdr,
	actionUrl: "https://weaveward.test/marketplace/orders/WW?access=a&b=c",
	orderedAt: NOW,
	paidAt: NOW,
	paymentType: "qris",
});

const file = (over: Partial<TDeliveryEmailFile>): TDeliveryEmailFile => ({
	productName: "Bonang",
	fileName: "bonang-design.fig",
	sizeBytes: 14_500_000,
	kind: ENTITLEMENT_KIND.DESIGN,
	url: "https://weaveward.test/api/marketplace/downloads/token-1",
	expiresAt: NOW,
	...over,
});

describe("marketplace order emails", (): void => {
	it("lists items, the summary and totals including a discount", (): void => {
		const email = receiptEmail(order(170_000));
		expect(email.subject).toBe(`Receipt for order ${NUMBER}`);
		expect(email.html).toContain(`Order ${NUMBER}`);
		expect(email.html).toContain("Bonang &lt;b&gt;");
		expect(email.html).not.toContain("Bonang <b>");
		expect(email.html).toContain("QRIS");
		expect(email.html).toContain("Rp\u00a0170.000");
		expect(email.html).toContain(
			'href="https://weaveward.test/marketplace/orders/WW?access=a&amp;b=c"',
		);
		expect(email.text).toContain("Bonang <b>");
		expect(email.text).toMatch(/Discount\s+-Rp\u00a0170\.000/);
		expect(email.text).toMatch(/TOTAL\s+Rp\u00a01\.530\.000/);
		expect(email.text).toMatch(/Payment method\s+QRIS/);
	});

	it("leaves the discount row out when there is none", (): void => {
		const email = receiptEmail(order(0));
		expect(email.html).not.toContain(COPY.DISCOUNT);
		expect(email.text).toMatch(/TOTAL\s+Rp\u00a01\.700\.000/);
	});

	it("never ships an em or en dash", (): void => {
		const email = receiptEmail(order(170_000));
		expect(`${email.html}${email.text}`).not.toMatch(/[\u2013\u2014]/);
	});
});

describe("marketplace delivery emails", (): void => {
	it("describes attached and linked deliveries differently", (): void => {
		const input = {
			name: "Ayu",
			orderNumber: NUMBER,
			kind: DELIVERY_KIND.DESIGN_FILE,
			files: [file({})],
			dashboardUrl: "https://weaveward.test/marketplace/account/purchases",
		} as const;
		expect(fileDeliveryEmail({ ...input, attached: true }).text).toContain(
			DELIVERY.ATTACHED_BODY,
		);
		expect(fileDeliveryEmail({ ...input, attached: false }).text).toContain(
			DELIVERY.LINKS_BODY,
		);
	});

	it("shows file name, size and a download button per ready file", (): void => {
		const email = fileDeliveryEmail({
			name: "Ayu",
			orderNumber: NUMBER,
			kind: DELIVERY_KIND.BUNDLE,
			attached: false,
			dashboardUrl: "https://weaveward.test/marketplace/account/purchases",
			files: [
				file({}),
				file({
					kind: ENTITLEMENT_KIND.SOURCE,
					fileName: "bonang-source.zip",
					sizeBytes: null,
					url: null,
					expiresAt: null,
				}),
			],
		});
		expect(email.html).toContain(
			`bonang-design.fig · ${formatFileSize(14_500_000)}`,
		);
		expect(email.html).toContain(
			'href="https://weaveward.test/api/marketplace/downloads/token-1"',
		);
		expect(email.html).toContain(DELIVERY.FILE_PREPARING);
		expect(email.html).toContain(DELIVERY.DESIGN_HOW_HEADING);
		expect(email.html).toContain(DELIVERY.SOURCE_HOW_HEADING);
		expect(email.text).toContain(
			`${DELIVERY.FILE_DOWNLOAD}: https://weaveward.test/api/marketplace/downloads/token-1`,
		);
		expect(email.text).toContain(`Source code · ${DELIVERY.FILE_PENDING}`);
	});

	it("formats file sizes in decimal units", (): void => {
		expect(formatFileSize(14_500_000)).toBe("14.5 MB");
		expect(formatFileSize(512)).toBe("512 byte");
	});
});

describe("marketplace product update emails", (): void => {
	it("lists release notes and explains how to opt out", (): void => {
		const email = productUpdateEmail({
			name: "",
			productName: "Komuta",
			version: "1.2.0",
			notes: "Faster checkout\n\n  New pages  ",
			actionUrl: "https://weaveward.test/marketplace/account/updates",
		});
		expect(email.subject).toBe("Komuta 1.2.0 is available");
		expect(email.text).toContain("- Faster checkout\n- New pages");
		expect(email.text).toContain(COPY.GREETING);
		expect(email.html).toContain(
			"You received this email because you own Komuta and product update emails are on.",
		);
	});
});
