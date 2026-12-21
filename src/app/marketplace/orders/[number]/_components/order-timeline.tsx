import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import type { FC, ReactElement } from "react";
import type { TOrderView } from "@/lib/marketplace/checkout/order-view";
import { ORDER_STATUS } from "@/lib/marketplace/constants/order";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	formatOrderDate,
	ORDER_TONE,
	orderStatusCopy,
	type TOrderTone,
} from "../_utils/order-copy";
import styles from "../order.module.css";

type TOrderTimelineProps = {
	order: TOrderView;
};

type TTimelineStep = {
	key: string;
	title: string;
	detail: string;
	tone: TOrderTone;
	done: boolean;
	current: boolean;
};

const RECEIPT = MARKETPLACE_MESSAGE.RECEIPT;
const STEP_KEY = {
	PLACED: "placed",
	PAYMENT: "payment",
	DELIVERY: "delivery",
} as const;

const timelineSteps = (order: TOrderView): TTimelineStep[] => {
	const copy = orderStatusCopy(order);
	const paid = order.status === ORDER_STATUS.PAID;
	const pending = order.status === ORDER_STATUS.PENDING;
	return [
		{
			key: STEP_KEY.PLACED,
			title: RECEIPT.STEP_PLACED,
			detail: formatOrderDate(order.createdAt),
			tone: ORDER_TONE.POSITIVE,
			done: true,
			current: false,
		},
		{
			key: STEP_KEY.PAYMENT,
			title: RECEIPT.STEP_PAYMENT,
			detail: pending
				? RECEIPT.PAY_BEFORE(formatOrderDate(order.paymentExpiresAt))
				: copy.payment,
			tone: copy.tone,
			done: paid,
			current: !paid,
		},
		{
			key: STEP_KEY.DELIVERY,
			title: RECEIPT.STEP_DELIVERY,
			detail: match(order.status)
				.with(ORDER_STATUS.PAID, (): string => RECEIPT.STEP_DELIVERY_DONE)
				.with(ORDER_STATUS.PENDING, (): string => RECEIPT.STEP_DELIVERY_WAITING)
				.otherwise((): string => RECEIPT.STEP_DELIVERY_STOPPED),
			tone: paid ? ORDER_TONE.POSITIVE : ORDER_TONE.NEUTRAL,
			done: paid,
			current: paid,
		},
	];
};

export const OrderTimeline: FC<TOrderTimelineProps> = (props): ReactElement => (
	<ol className={styles.timeline} aria-label={RECEIPT.TIMELINE_LABEL}>
		{A.map(
			timelineSteps(props.order),
			(step: TTimelineStep): ReactElement => (
				<li
					key={step.key}
					className={styles.timelineStep}
					data-tone={step.tone}
					data-done={step.done}
					aria-current={step.current ? "step" : undefined}
				>
					<span className={styles.timelineDot} aria-hidden="true" />
					<span className={styles.timelineTitle}>{step.title}</span>
					<span className={styles.timelineDetail}>{step.detail}</span>
				</li>
			),
		)}
	</ol>
);
