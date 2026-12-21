import type { FC, ReactElement } from "react";
import type { TMarketplaceOrderWithItems } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { DetailSection } from "../../../_components/detail-section";
import { FieldRow } from "../../../_components/field-row";
import { formatIdr } from "../../../_utils/format";
import styles from "../../../marketplace-admin.module.css";
import { discountAmountText, discountLabel } from "../_utils/order-detail";
import { OrderItemCards } from "./order-item-cards";
import { OrderItemsTable } from "./order-items-table";

type TOrderItemsProps = {
	order: TMarketplaceOrderWithItems;
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;

export const OrderItems: FC<TOrderItemsProps> = (props): ReactElement => (
	<DetailSection title={M.ITEMS_TITLE}>
		<OrderItemsTable items={props.order.items} />
		<OrderItemCards items={props.order.items} />
		<div className={styles.panel}>
			<dl className={styles.fieldset} aria-label={M.TOTALS_LABEL}>
				<FieldRow label={M.SUBTOTAL}>
					{formatIdr(props.order.subtotalIdr)}
				</FieldRow>
				<FieldRow label={discountLabel(props.order)}>
					{discountAmountText(props.order)}
				</FieldRow>
				<FieldRow label={M.TOTAL}>
					<strong>{formatIdr(props.order.totalIdr)}</strong>
				</FieldRow>
			</dl>
		</div>
	</DetailSection>
);
