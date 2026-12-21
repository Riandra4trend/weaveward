import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
	midtransSignature,
	verifyMidtransSignature,
} from "./midtrans-signature";

const SERVER_KEY = "SB-Mid-server-test-key";
const FIELDS = {
	orderId: "WW-20260101-ABC234",
	statusCode: "200",
	grossAmount: "673500.00",
};

const expected = createHash("sha512")
	.update(
		`${FIELDS.orderId}${FIELDS.statusCode}${FIELDS.grossAmount}${SERVER_KEY}`,
	)
	.digest("hex");

describe("midtransSignature", (): void => {
	it("is sha512 of order id, status code, gross amount and server key", async (): Promise<void> => {
		expect(await midtransSignature(FIELDS, SERVER_KEY)).toBe(expected);
	});
});

describe("verifyMidtransSignature", (): void => {
	it("accepts the matching signature in either case", async (): Promise<void> => {
		expect(
			await verifyMidtransSignature(
				{ ...FIELDS, signatureKey: expected },
				SERVER_KEY,
			),
		).toBe(true);
		expect(
			await verifyMidtransSignature(
				{ ...FIELDS, signatureKey: expected.toUpperCase() },
				SERVER_KEY,
			),
		).toBe(true);
	});

	it("rejects a tampered amount, a wrong key and an empty server key", async (): Promise<void> => {
		expect(
			await verifyMidtransSignature(
				{ ...FIELDS, grossAmount: "1.00", signatureKey: expected },
				SERVER_KEY,
			),
		).toBe(false);
		expect(
			await verifyMidtransSignature(
				{ ...FIELDS, signatureKey: expected },
				"other",
			),
		).toBe(false);
		expect(
			await verifyMidtransSignature({ ...FIELDS, signatureKey: expected }, ""),
		).toBe(false);
	});
});
