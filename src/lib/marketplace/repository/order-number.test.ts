import { describe, expect, it } from "vitest";
import { TEST_NOW } from "../test-database";
import { generateOrderNumber } from "./order-number";

const ORDER_NUMBER_FORMAT = /^WW-\d{8}-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/;

describe("generateOrderNumber", (): void => {
	it("builds the number from the UTC date and the random bytes", (): void => {
		expect(
			generateOrderNumber(TEST_NOW, new Uint8Array([0, 1, 31, 32, 33, 255])),
		).toBe("WW-20260101-AB9AB9");
	});

	it("uses the UTC calendar day", (): void => {
		expect(
			generateOrderNumber(Date.UTC(2026, 11, 31, 23, 59), new Uint8Array(6)),
		).toBe("WW-20261231-AAAAAA");
	});

	it("generates random numbers in the expected format", (): void => {
		const first = generateOrderNumber(TEST_NOW);
		expect(first).toMatch(ORDER_NUMBER_FORMAT);
		expect(generateOrderNumber(TEST_NOW)).toMatch(ORDER_NUMBER_FORMAT);
	});
});
