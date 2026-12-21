import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TAccountOrder } from "@/lib/marketplace/account/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	marketplaceAccountPath,
} from "@/shared/marketplace-routes";
import { ACCOUNT_DOM_ID } from "../../_constants/account-dom";
import styles from "../sections.module.css";
import { OrderRow } from "./order-row";

export type TRecentOrdersProps = {
	orders: readonly TAccountOrder[];
};

const ACCOUNT = MARKETPLACE_MESSAGE.ACCOUNT;

export const RecentOrders: FC<TRecentOrdersProps> = (props): ReactElement => (
	<section
		className={styles.panel}
		aria-labelledby={ACCOUNT_DOM_ID.RECENT_ORDERS}
	>
		<div className={styles.panelHeader}>
			<h2 id={ACCOUNT_DOM_ID.RECENT_ORDERS} className={styles.panelTitle}>
				{ACCOUNT.OVERVIEW_RECENT_ORDERS}
			</h2>
			<Link
				href={marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.ORDERS)}
				className={styles.panelLink}
			>
				{ACCOUNT.OVERVIEW_ALL_ORDERS}
			</Link>
		</div>
		<ul className={styles.orderList}>
			{A.map(
				props.orders,
				(order: TAccountOrder): ReactElement => (
					<OrderRow key={order.id} order={order} />
				),
			)}
		</ul>
	</section>
);
