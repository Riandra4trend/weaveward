import { describe, expect, it } from "vitest";
import {
	MIDTRANS_FRAUD_STATUS,
	MIDTRANS_TRANSACTION_STATUS,
	ORDER_STATUS,
} from "./constants";
import {
	midtransOrderStatus,
	nextOrderStatus,
	ORDER_TRANSITION_KIND,
	orderTransition,
} from "./order-status";

const STATUS = MIDTRANS_TRANSACTION_STATUS;
const FRAUD = MIDTRANS_FRAUD_STATUS;

describe("midtransOrderStatus", (): void => {
	it.each([
		[STATUS.CAPTURE, FRAUD.ACCEPT, ORDER_STATUS.PAID],
		[STATUS.CAPTURE, null, ORDER_STATUS.PAID],
		[STATUS.CAPTURE, FRAUD.CHALLENGE, ORDER_STATUS.PENDING],
		[STATUS.CAPTURE, FRAUD.DENY, ORDER_STATUS.FAILED],
		[STATUS.SETTLEMENT, FRAUD.ACCEPT, ORDER_STATUS.PAID],
		[STATUS.SETTLEMENT, null, ORDER_STATUS.PAID],
		[STATUS.PENDING, null, ORDER_STATUS.PENDING],
		[STATUS.DENY, FRAUD.DENY, ORDER_STATUS.FAILED],
		[STATUS.FAILURE, null, ORDER_STATUS.FAILED],
		[STATUS.CANCEL, null, ORDER_STATUS.CANCELLED],
		[STATUS.EXPIRE, null, ORDER_STATUS.EXPIRED],
		[STATUS.REFUND, null, ORDER_STATUS.REFUNDED],
		[STATUS.CHARGEBACK, null, ORDER_STATUS.REFUNDED],
	])(
		"maps %s with fraud %s to %s",
		(transactionStatus: string, fraudStatus:
			| string
			| null, expected: string): void => {
			expect(midtransOrderStatus({ transactionStatus, fraudStatus })).toBe(
				expected,
			);
		},
	);

	it("leaves partial refunds and unknown statuses to the owner", (): void => {
		expect(
			midtransOrderStatus({
				transactionStatus: STATUS.PARTIAL_REFUND,
				fraudStatus: null,
			}),
		).toBeNull();
		expect(
			midtransOrderStatus({
				transactionStatus: "something_new",
				fraudStatus: null,
			}),
		).toBeNull();
	});
});

describe("orderTransition", (): void => {
	it("applies allowed transitions", (): void => {
		expect(orderTransition(ORDER_STATUS.PENDING, ORDER_STATUS.PAID)).toEqual({
			kind: ORDER_TRANSITION_KIND.APPLY,
			from: ORDER_STATUS.PENDING,
			to: ORDER_STATUS.PAID,
		});
		expect(orderTransition(ORDER_STATUS.FAILED, ORDER_STATUS.PAID).kind).toBe(
			ORDER_TRANSITION_KIND.APPLY,
		);
		expect(orderTransition(ORDER_STATUS.EXPIRED, ORDER_STATUS.PAID).kind).toBe(
			ORDER_TRANSITION_KIND.APPLY,
		);
		expect(orderTransition(ORDER_STATUS.PAID, ORDER_STATUS.REFUNDED).kind).toBe(
			ORDER_TRANSITION_KIND.APPLY,
		);
	});

	it("is idempotent for repeated notifications", (): void => {
		expect(orderTransition(ORDER_STATUS.PAID, ORDER_STATUS.PAID)).toEqual({
			kind: ORDER_TRANSITION_KIND.UNCHANGED,
			from: ORDER_STATUS.PAID,
			to: ORDER_STATUS.PAID,
		});
	});

	it("never moves a paid order backwards or revives a closed one", (): void => {
		expect(orderTransition(ORDER_STATUS.PAID, ORDER_STATUS.PENDING)).toEqual({
			kind: ORDER_TRANSITION_KIND.IGNORED,
			from: ORDER_STATUS.PAID,
			to: ORDER_STATUS.PAID,
		});
		expect(orderTransition(ORDER_STATUS.PAID, ORDER_STATUS.EXPIRED).kind).toBe(
			ORDER_TRANSITION_KIND.IGNORED,
		);
		expect(
			orderTransition(ORDER_STATUS.CANCELLED, ORDER_STATUS.PAID).kind,
		).toBe(ORDER_TRANSITION_KIND.IGNORED);
		expect(orderTransition(ORDER_STATUS.REFUNDED, ORDER_STATUS.PAID).kind).toBe(
			ORDER_TRANSITION_KIND.IGNORED,
		);
	});
});

describe("nextOrderStatus", (): void => {
	it("combines the Midtrans mapping with the transition rules", (): void => {
		expect(
			nextOrderStatus(ORDER_STATUS.PENDING, {
				transactionStatus: STATUS.SETTLEMENT,
				fraudStatus: FRAUD.ACCEPT,
			}).to,
		).toBe(ORDER_STATUS.PAID);
		expect(
			nextOrderStatus(ORDER_STATUS.PAID, {
				transactionStatus: STATUS.EXPIRE,
				fraudStatus: null,
			}).kind,
		).toBe(ORDER_TRANSITION_KIND.IGNORED);
		expect(
			nextOrderStatus(ORDER_STATUS.PENDING, {
				transactionStatus: STATUS.PARTIAL_REFUND,
				fraudStatus: null,
			}).kind,
		).toBe(ORDER_TRANSITION_KIND.IGNORED);
	});
});
