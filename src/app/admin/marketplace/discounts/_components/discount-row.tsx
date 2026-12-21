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

type TDiscountRowProps = {
	discount: TMarketplaceDiscount;
	state: TDiscountState;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const DiscountRow: FC<TDiscountRowProps> = (props): ReactElement => (
	<tr>
		<td>
			<strong className={styles.mono}>{props.discount.code}</strong>
		</td>
		<td className={styles.muted}>
			{props.discount.description || SHELL.EMPTY_VALUE}
		</td>
		<td>{discountKindLabel(props.discount.kind)}</td>
		<td className={styles.numeric}>{discountValueText(props.discount)}</td>
		<td className={styles.numeric}>
			{formatIdr(props.discount.minSubtotalIdr)}
		</td>
		<td className={styles.numeric}>{redemptionText(props.discount)}</td>
		<td>{formatDate(props.discount.startsAt)}</td>
		<td>{formatDate(props.discount.endsAt)}</td>
		<td>
			<StatusPill
				label={discountStateLabel(props.state)}
				tone={discountStateTone(props.state)}
			/>
		</td>
		<td>
			<DiscountActions discount={props.discount} />
		</td>
	</tr>
);
