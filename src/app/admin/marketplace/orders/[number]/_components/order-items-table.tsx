import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceOrderItem } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceProductPath } from "@/shared/marketplace-routes";
import { formatIdr, formatNumber } from "../../../_utils/format";
import { optionLabel } from "../../../_utils/labels";
import styles from "../../../marketplace-admin.module.css";
import { itemLicenseText } from "../_utils/order-detail";

type TOrderItemsTableProps = {
	items: readonly TMarketplaceOrderItem[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;

export const OrderItemsTable: FC<TOrderItemsTableProps> = (
	props,
): ReactElement => (
	<div className={`${styles.tableWrap} ${styles.responsive}`}>
		<table className={styles.table}>
			<caption>{M.ITEMS_CAPTION}</caption>
			<thead>
				<tr>
					<th scope="col">{M.COLUMN_PRODUCT}</th>
					<th scope="col">{M.COLUMN_OPTION}</th>
					<th scope="col">{M.COLUMN_LICENSE}</th>
					<th scope="col" className={styles.numeric}>
						{M.COLUMN_BASE}
					</th>
					<th scope="col" className={styles.numeric}>
						{M.COLUMN_UNIT}
					</th>
					<th scope="col" className={styles.numeric}>
						{M.COLUMN_QUANTITY}
					</th>
					<th scope="col" className={styles.numeric}>
						{M.COLUMN_LINE_TOTAL}
					</th>
				</tr>
			</thead>
			<tbody>
				{A.map(
					props.items,
					(item: TMarketplaceOrderItem): ReactElement => (
						<tr key={item.id}>
							<th scope="row">
								<Link
									className={styles.rowLink}
									href={adminMarketplaceProductPath(item.productId)}
								>
									{item.productName}
								</Link>
							</th>
							<td>{optionLabel(item.option)}</td>
							<td>{itemLicenseText(item)}</td>
							<td className={styles.numeric}>{formatIdr(item.basePriceIdr)}</td>
							<td className={styles.numeric}>{formatIdr(item.unitPriceIdr)}</td>
							<td className={styles.numeric}>{formatNumber(item.quantity)}</td>
							<td className={styles.numeric}>{formatIdr(item.lineTotalIdr)}</td>
						</tr>
					),
				)}
			</tbody>
		</table>
	</div>
);
