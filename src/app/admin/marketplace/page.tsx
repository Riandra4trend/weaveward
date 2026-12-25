import Link from "next/link";
import type { FC, ReactElement } from "react";
import { adminOverview } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplaceNewProductPath,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import { PageHeader } from "./_components/page-header";
import { FailedDeliveriesCard } from "./_overview/failed-deliveries-card";
import { OverviewStats } from "./_overview/overview-stats";
import { RecentOrders } from "./_overview/recent-orders";
import { RevenueChart } from "./_overview/revenue-chart";
import { ReviewQueue } from "./_overview/review-queue";
import { SalesBars } from "./_overview/sales-bars";
import { overviewSales } from "./_overview/sales-rows";
import { OVERVIEW_SECTION_ID } from "./_overview/section-ids";
import { StatusLinks } from "./_overview/status-links";
import { StorageCard } from "./_overview/storage-card";
import { requireAdminPage } from "./_utils/require-admin";
import styles from "./marketplace-admin.module.css";

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;

const MarketplaceOverviewPage: FC = async (): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const overview = await adminOverview(db, Date.now());
	const sales = overviewSales(overview);
	return (
		<>
			<PageHeader
				eyebrow={M.EYEBROW}
				title={M.PAGE_TITLE}
				description={M.PAGE_DESCRIPTION}
				actions={
					<>
						<Link
							className={styles.button}
							href={adminMarketplaceNewProductPath()}
						>
							{M.NEW_PRODUCT}
						</Link>
						<Link
							className={styles.buttonSecondary}
							href={adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.ORDERS)}
						>
							{M.VIEW_ORDERS}
						</Link>
					</>
				}
			/>
			<OverviewStats revenue={overview.revenue} />
			<div className={styles.grid2}>
				<FailedDeliveriesCard count={overview.failedDeliveries} />
				<StatusLinks statuses={overview.statuses} />
			</div>
			<StorageCard storedBytes={overview.storedBytes} />
			<RevenueChart
				days={overview.revenueByDay}
				hasSales={overview.revenue.paidOrders > 0}
			/>
			<div className={styles.grid3}>
				<SalesBars
					id={OVERVIEW_SECTION_ID.TOP_PRODUCTS}
					title={M.TOP_PRODUCTS_TITLE}
					rows={sales.topProducts}
				/>
				<SalesBars
					id={OVERVIEW_SECTION_ID.BY_OPTION}
					title={M.BY_OPTION_TITLE}
					rows={sales.byOption}
				/>
				<SalesBars
					id={OVERVIEW_SECTION_ID.BY_LICENSE}
					title={M.BY_LICENSE_TITLE}
					rows={sales.byLicense}
				/>
			</div>
			<div className={styles.split}>
				<RecentOrders orders={overview.recentOrders} />
				<ReviewQueue
					items={overview.reviewQueue}
					total={overview.reviewQueueTotal}
				/>
			</div>
		</>
	);
};

export default MarketplaceOverviewPage;
