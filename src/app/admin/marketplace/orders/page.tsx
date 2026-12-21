import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { match } from "ts-pattern";
import type { TOrderListPage } from "@/lib/marketplace";
import {
	adminOrderQuerySchema,
	isDateRangeValid,
	listAdminOrders,
	orderDateRange,
} from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import { EmptyState } from "../_components/empty-state";
import { PageHeader } from "../_components/page-header";
import { Pager } from "../_components/pager";
import { requireAdminPage } from "../_utils/require-admin";
import { firstParams, type TPageSearchParams } from "../_utils/search-params";
import styles from "../marketplace-admin.module.css";
import { OrderCards } from "./_components/order-cards";
import { OrderFilters } from "./_components/order-filters";
import { OrdersTable } from "./_components/orders-table";
import { orderFilterValues } from "./_utils/order-filters";

type TOrdersPageProps = {
	searchParams: TPageSearchParams;
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;

const OrdersPage: FC<TOrdersPageProps> = async (
	props,
): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const params = firstParams(await props.searchParams);
	const query = adminOrderQuerySchema.parse(params);
	const rangeValid = isDateRangeValid(orderDateRange(query.from, query.to));
	const result = rangeValid ? await listAdminOrders(db, query) : null;
	const basePath = adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.ORDERS);
	return (
		<>
			<PageHeader
				eyebrow={M.EYEBROW}
				title={M.PAGE_TITLE}
				description={M.PAGE_DESCRIPTION}
			/>
			<OrderFilters values={orderFilterValues(query)} rangeValid={rangeValid} />
			{match(result)
				.with(
					null,
					(): ReactElement => (
						<p className={styles.alert} role="alert">
							{MARKETPLACE_MESSAGE.ADMIN_ERROR.DATE_RANGE_INVALID}
						</p>
					),
				)
				.when(
					(page: TOrderListPage): boolean => A.isEmpty(page.items),
					(): ReactElement => (
						<EmptyState
							title={M.EMPTY_TITLE}
							description={M.EMPTY_DESCRIPTION}
						/>
					),
				)
				.otherwise(
					(page: TOrderListPage): ReactElement => (
						<>
							<OrdersTable orders={page.items} />
							<OrderCards orders={page.items} />
							<Pager
								basePath={basePath}
								params={params}
								page={page.page}
								pageSize={page.pageSize}
								total={page.total}
							/>
						</>
					),
				)}
		</>
	);
};

export default OrdersPage;
