import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { loadAccountOverview } from "@/lib/marketplace/account";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	MARKETPLACE_PATH,
} from "@/shared/marketplace-routes";
import { AccountNotice } from "../_components/account-notice";
import { EmptyState } from "../_components/empty-state";
import { PageHeader } from "../_components/page-header";
import { accountMetadata } from "../_utils/account-metadata";
import { firstName } from "../_utils/account-name";
import {
	accountNotice,
	type TAccountSearchParams,
} from "../_utils/account-notice";
import { requireAccountSession } from "../_utils/account-session";
import { OverviewStats } from "./_components/overview-stats";
import { ReadyDownloads } from "./_components/ready-downloads";
import { RecentOrders } from "./_components/recent-orders";
import { readyPurchases } from "./_utils/purchase-state";
import styles from "./sections.module.css";

type TOverviewPageProps = {
	searchParams: TAccountSearchParams;
};

const ACCOUNT = MARKETPLACE_MESSAGE.ACCOUNT;

export const metadata: Metadata = accountMetadata(ACCOUNT.META_OVERVIEW);

const OverviewPage: FC<TOverviewPageProps> = async (
	props,
): Promise<ReactElement> => {
	const session = await requireAccountSession(
		MARKETPLACE_ACCOUNT_SECTION.OVERVIEW,
	);
	const [overview, notice] = await Promise.all([
		loadAccountOverview(await marketplaceDatabase(), session.customer.id),
		accountNotice(props.searchParams),
	]);
	return (
		<>
			<PageHeader
				eyebrow={ACCOUNT.OVERVIEW_EYEBROW}
				title={ACCOUNT.OVERVIEW_GREETING(firstName(session.customer.name))}
				description={ACCOUNT.OVERVIEW_DESCRIPTION}
			/>
			{notice ? <AccountNotice notice={notice} /> : null}
			<OverviewStats overview={overview} />
			{overview.orderCount === 0 ? (
				<EmptyState
					title={ACCOUNT.OVERVIEW_EMPTY_TITLE}
					body={ACCOUNT.OVERVIEW_EMPTY_BODY}
					action={{
						label: ACCOUNT.OVERVIEW_EMPTY_ACTION,
						href: MARKETPLACE_PATH.CATALOG,
					}}
				/>
			) : (
				<div className={styles.overviewGrid}>
					<RecentOrders orders={overview.recentOrders} />
					<ReadyDownloads
						purchases={readyPurchases(overview.recentPurchases)}
					/>
				</div>
			)}
		</>
	);
};

export default OverviewPage;
