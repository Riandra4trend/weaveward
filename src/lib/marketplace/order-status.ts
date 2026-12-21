import { A } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import {
	MIDTRANS_FRAUD_STATUS,
	MIDTRANS_TRANSACTION_STATUS,
	ORDER_STATUS,
	type TOrderStatus,
} from "./constants";

export const ORDER_TRANSITION_KIND = {
	APPLY: "apply",
	UNCHANGED: "unchanged",
	IGNORED: "ignored",
} as const;

export type TOrderTransitionKind =
	(typeof ORDER_TRANSITION_KIND)[keyof typeof ORDER_TRANSITION_KIND];

export type TOrderTransition = {
	kind: TOrderTransitionKind;
	from: TOrderStatus;
	to: TOrderStatus;
};

export type TMidtransOutcome = {
	transactionStatus: string;
	fraudStatus: string | null;
};

export const ORDER_TRANSITIONS: Readonly<
	Record<TOrderStatus, readonly TOrderStatus[]>
> = {
	[ORDER_STATUS.PENDING]: [
		ORDER_STATUS.PAID,
		ORDER_STATUS.FAILED,
		ORDER_STATUS.EXPIRED,
		ORDER_STATUS.CANCELLED,
	],
	[ORDER_STATUS.FAILED]: [
		ORDER_STATUS.PENDING,
		ORDER_STATUS.PAID,
		ORDER_STATUS.EXPIRED,
		ORDER_STATUS.CANCELLED,
	],
	[ORDER_STATUS.EXPIRED]: [ORDER_STATUS.PAID],
	[ORDER_STATUS.CANCELLED]: [],
	[ORDER_STATUS.PAID]: [ORDER_STATUS.REFUNDED],
	[ORDER_STATUS.REFUNDED]: [],
};

const acceptedFraud = (fraudStatus: string | null): boolean =>
	fraudStatus === null || fraudStatus === MIDTRANS_FRAUD_STATUS.ACCEPT;

export const midtransOrderStatus = (
	outcome: TMidtransOutcome,
): TOrderStatus | null =>
	match(outcome.transactionStatus)
		.with(
			MIDTRANS_TRANSACTION_STATUS.CAPTURE,
			(): TOrderStatus =>
				match(outcome.fraudStatus)
					.with(
						MIDTRANS_FRAUD_STATUS.CHALLENGE,
						(): TOrderStatus => ORDER_STATUS.PENDING,
					)
					.with(
						MIDTRANS_FRAUD_STATUS.DENY,
						(): TOrderStatus => ORDER_STATUS.FAILED,
					)
					.otherwise(
						(): TOrderStatus =>
							acceptedFraud(outcome.fraudStatus)
								? ORDER_STATUS.PAID
								: ORDER_STATUS.PENDING,
					),
		)
		.with(
			MIDTRANS_TRANSACTION_STATUS.SETTLEMENT,
			(): TOrderStatus =>
				outcome.fraudStatus === MIDTRANS_FRAUD_STATUS.DENY
					? ORDER_STATUS.FAILED
					: ORDER_STATUS.PAID,
		)
		.with(
			P.union(
				MIDTRANS_TRANSACTION_STATUS.PENDING,
				MIDTRANS_TRANSACTION_STATUS.AUTHORIZE,
			),
			(): TOrderStatus => ORDER_STATUS.PENDING,
		)
		.with(
			P.union(
				MIDTRANS_TRANSACTION_STATUS.DENY,
				MIDTRANS_TRANSACTION_STATUS.FAILURE,
			),
			(): TOrderStatus => ORDER_STATUS.FAILED,
		)
		.with(
			MIDTRANS_TRANSACTION_STATUS.CANCEL,
			(): TOrderStatus => ORDER_STATUS.CANCELLED,
		)
		.with(
			MIDTRANS_TRANSACTION_STATUS.EXPIRE,
			(): TOrderStatus => ORDER_STATUS.EXPIRED,
		)
		.with(
			P.union(
				MIDTRANS_TRANSACTION_STATUS.REFUND,
				MIDTRANS_TRANSACTION_STATUS.CHARGEBACK,
			),
			(): TOrderStatus => ORDER_STATUS.REFUNDED,
		)
		.otherwise((): null => null);

export const canTransition = (from: TOrderStatus, to: TOrderStatus): boolean =>
	A.includes(ORDER_TRANSITIONS[from], to);

export const orderTransition = (
	from: TOrderStatus,
	to: TOrderStatus,
): TOrderTransition =>
	match({ same: from === to, allowed: canTransition(from, to) })
		.with(
			{ same: true },
			(): TOrderTransition => ({
				kind: ORDER_TRANSITION_KIND.UNCHANGED,
				from,
				to: from,
			}),
		)
		.with(
			{ allowed: true },
			(): TOrderTransition => ({
				kind: ORDER_TRANSITION_KIND.APPLY,
				from,
				to,
			}),
		)
		.otherwise(
			(): TOrderTransition => ({
				kind: ORDER_TRANSITION_KIND.IGNORED,
				from,
				to: from,
			}),
		);

export const nextOrderStatus = (
	current: TOrderStatus,
	outcome: TMidtransOutcome,
): TOrderTransition => {
	const target = midtransOrderStatus(outcome);
	return target === null
		? { kind: ORDER_TRANSITION_KIND.IGNORED, from: current, to: current }
		: orderTransition(current, target);
};
