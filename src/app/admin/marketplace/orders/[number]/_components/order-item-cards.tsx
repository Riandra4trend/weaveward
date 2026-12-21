import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceOrderItem } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceProductPath } from "@/shared/marketplace-routes";
import { FieldRow } from "../../../_components/field-row";
import { formatIdr, formatNumber } from "../../../_utils/format";
import { optionLabel } from "../../../_utils/labels";
import styles from "../../../marketplace-admin.module.css";
import { itemLicenseText } from "../_utils/order-detail";

type TOrderItemCardsProps = {
	items: readonly TMarketplaceOrderItem[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;

export const OrderItemCards: FC<TOrderItemCardsProps> = (
	props,
): ReactElement => (
	<ul className={styles.cards} aria-label={M.ITEMS_CAPTION}>
		{A.map(
			props.items,
			(item: TMarketplaceOrderItem): ReactElement => (
				<li key={item.id} className={styles.card}>
					<Link
						className={styles.rowLink}
						href={adminMarketplaceProductPath(item.productId)}
					>
						{item.productName}
					</Link>
					<dl className={styles.fieldset}>
						<FieldRow label={M.COLUMN_OPTION}>
							{optionLabel(item.option)}
						</FieldRow>
						<FieldRow label={M.COLUMN_LICENSE}>
							{itemLicenseText(item)}
						</FieldRow>
						<FieldRow label={M.COLUMN_BASE}>
							{formatIdr(item.basePriceIdr)}
						</FieldRow>
						<FieldRow label={M.COLUMN_UNIT}>
							{formatIdr(item.unitPriceIdr)}
						</FieldRow>
						<FieldRow label={M.COLUMN_QUANTITY}>
							{formatNumber(item.quantity)}
						</FieldRow>
						<FieldRow label={M.COLUMN_LINE_TOTAL}>
							{formatIdr(item.lineTotalIdr)}
						</FieldRow>
					</dl>
				</li>
			),
		)}
	</ul>
);
