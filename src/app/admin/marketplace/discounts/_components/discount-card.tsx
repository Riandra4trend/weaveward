import type { FC, ReactElement } from "react";
import type { TMarketplaceDiscount } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { StatusPill } from "../../_components/status-pill";
import { formatDate, formatIdr } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import type { TDiscountState } from "../_constants/discount";
import {
	discountKindLabel,
	discountStateLabel,
	discountStateTone,
	discountValueText,
	redemptionText,
} from "../_utils/discount-view";
import { DiscountActions } from "./discount-actions";

type TDiscountCardProps = {
	discount: TMarketplaceDiscount;
	state: TDiscountState;
};

const DM = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.DISCOUNTS;

export const DiscountCard: FC<TDiscountCardProps> = (props): ReactElement => (
	<li className={styles.card}>
		<div className={styles.cardRow}>
			<strong className={styles.mono}>{props.discount.code}</strong>
			<StatusPill
				label={discountStateLabel(props.state)}
				tone={discountStateTone(props.state)}
			/>
		</div>
		{props.discount.description ? (
			<p className={styles.muted}>{props.discount.description}</p>
		) : null}
		<div className={styles.cardRow}>
			<span className={styles.muted}>
				{discountKindLabel(props.discount.kind)}
			</span>
			<strong>{discountValueText(props.discount)}</strong>
		</div>
		<div className={styles.cardRow}>
			<span className={styles.muted}>{DM.COLUMN_MIN_SUBTOTAL}</span>
			<span>{formatIdr(props.discount.minSubtotalIdr)}</span>
		</div>
		<div className={styles.cardRow}>
			<span className={styles.muted}>{DM.COLUMN_REDEMPTIONS}</span>
			<span>{redemptionText(props.discount)}</span>
		</div>
		<div className={styles.cardRow}>
			<span className={styles.muted}>{DM.COLUMN_STARTS}</span>
			<span>{formatDate(props.discount.startsAt)}</span>
		</div>
		<div className={styles.cardRow}>
			<span className={styles.muted}>{DM.COLUMN_ENDS}</span>
			<span>{formatDate(props.discount.endsAt)}</span>
		</div>
		<DiscountActions discount={props.discount} />
	</li>
);
