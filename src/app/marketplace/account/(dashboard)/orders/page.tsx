import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import {
	listAccountOrders,
	type TAccountOrder,
} from "@/lib/marketplace/account";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	MARKETPLACE_PATH,
} from "@/shared/marketplace-routes";
import { EmptyState } from "../../_components/empty-state";
import { PageHeader } from "../../_components/page-header";
import { accountMetadata } from "../../_utils/account-metadata";
import { requireAccountSession } from "../../_utils/account-session";
import { OrderRow } from "../_components/order-row";
import styles from "../sections.module.css";

const ORDERS = MARKETPLACE_MESSAGE.ACCOUNT_ORDERS;

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_ORDERS,
);

const OrdersPage: FC = async (): Promise<ReactElement> => {
	const session = await requireAccountSession(
		MARKETPLACE_ACCOUNT_SECTION.ORDERS,
	);
	const orders = await listAccountOrders(
		await marketplaceDatabase(),
		session.customer.id,
	);
	return (
		<>
			<PageHeader
				eyebrow={ORDERS.ORDERS_EYEBROW}
				title={ORDERS.ORDERS_TITLE}
				description={ORDERS.ORDERS_DESCRIPTION}
			/>
			{A.isEmpty(orders) ? (
				<EmptyState
					title={ORDERS.ORDERS_EMPTY_TITLE}
					body={ORDERS.ORDERS_EMPTY_BODY}
					action={{
						label: ORDERS.ORDERS_EMPTY_ACTION,
						href: MARKETPLACE_PATH.CATALOG,
					}}
				/>
			) : (
				<ul className={styles.orderList} aria-label={ORDERS.ORDER_LIST_LABEL}>
					{A.map(
						orders,
						(order: TAccountOrder): ReactElement => (
							<OrderRow key={order.id} order={order} />
						),
					)}
				</ul>
			)}
		</>
	);
};

export default OrdersPage;
