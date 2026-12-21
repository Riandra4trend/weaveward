import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { useId } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import { OPTION_LABEL } from "@/components/marketplace/option-labels";
import type {
	TOrderView,
	TOrderViewItem,
} from "@/lib/marketplace/checkout/order-view";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceProductPath } from "@/shared/marketplace-routes";
import { OrderTotals } from "../../../cart/_components/order-totals";
import styles from "../order.module.css";

type TOrderItemsProps = {
	order: TOrderView;
};

const RECEIPT = MARKETPLACE_MESSAGE.RECEIPT;

export const OrderItems: FC<TOrderItemsProps> = (props): ReactElement => {
	const titleId = useId();
	return (
		<section className={styles.card} aria-labelledby={titleId}>
			<h2 id={titleId} className={styles.cardTitle}>
				{RECEIPT.ITEMS_TITLE}
			</h2>
			<table className={styles.table}>
				<thead>
					<tr>
						<th scope="col">{RECEIPT.COLUMN_ITEM}</th>
						<th scope="col">{RECEIPT.COLUMN_LICENSE}</th>
						<th scope="col" className={styles.numeric}>
							{RECEIPT.COLUMN_QUANTITY}
						</th>
						<th scope="col" className={styles.numeric}>
							{RECEIPT.COLUMN_PRICE}
						</th>
						<th scope="col" className={styles.numeric}>
							{RECEIPT.COLUMN_TOTAL}
						</th>
					</tr>
				</thead>
				<tbody>
					{A.map(
						props.order.items,
						(item: TOrderViewItem): ReactElement => (
							<tr key={item.id}>
								<td data-label={RECEIPT.COLUMN_ITEM}>
									<Link href={marketplaceProductPath(item.productSlug)}>
										{item.productName}
									</Link>
									<span className={styles.itemOption}>
										{OPTION_LABEL[item.option]}
									</span>
								</td>
								<td data-label={RECEIPT.COLUMN_LICENSE}>{item.licenseName}</td>
								<td
									data-label={RECEIPT.COLUMN_QUANTITY}
									className={styles.numeric}
								>
									{item.quantity}
								</td>
								<td
									data-label={RECEIPT.COLUMN_PRICE}
									className={styles.numeric}
								>
									{formatIdr(item.unitPriceIdr)}
								</td>
								<td
									data-label={RECEIPT.COLUMN_TOTAL}
									className={styles.numeric}
								>
									{formatIdr(item.lineTotalIdr)}
								</td>
							</tr>
						),
					)}
				</tbody>
			</table>
			<div className={styles.totals}>
				<OrderTotals
					subtotalIdr={props.order.subtotalIdr}
					discountIdr={props.order.discountIdr}
					totalIdr={props.order.totalIdr}
					discountCode={props.order.discountCode}
				/>
			</div>
		</section>
	);
};
