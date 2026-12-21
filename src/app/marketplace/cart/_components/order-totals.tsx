import type { FC, ReactElement } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../cart.module.css";

type TOrderTotalsProps = {
	subtotalIdr: number;
	discountIdr: number;
	totalIdr: number;
	discountCode: string | null;
};

const COPY = MARKETPLACE_MESSAGE.CART;

export const OrderTotals: FC<TOrderTotalsProps> = (props): ReactElement => (
	<dl className={styles.totals}>
		<div className={styles.totalRow}>
			<dt>{COPY.SUBTOTAL}</dt>
			<dd>{formatIdr(props.subtotalIdr)}</dd>
		</div>
		{props.discountIdr > 0 ? (
			<div className={styles.totalRow}>
				<dt>
					{props.discountCode
						? COPY.DISCOUNT_WITH_CODE(props.discountCode)
						: COPY.DISCOUNT}
				</dt>
				<dd className={styles.saving}>{`-${formatIdr(props.discountIdr)}`}</dd>
			</div>
		) : null}
		<div className={styles.grandTotal}>
			<dt>{COPY.TOTAL}</dt>
			<dd>{formatIdr(props.totalIdr)}</dd>
		</div>
	</dl>
);
