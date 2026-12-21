import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import {
	listAccountReceipts,
	type TAccountOrder,
} from "@/lib/marketplace/account";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_ACCOUNT_SECTION } from "@/shared/marketplace-routes";
import { EmptyState } from "../../_components/empty-state";
import { PageHeader } from "../../_components/page-header";
import { accountMetadata } from "../../_utils/account-metadata";
import { requireAccountSession } from "../../_utils/account-session";
import { ReceiptCard } from "../_components/receipt-card";
import styles from "../sections.module.css";

const ORDERS = MARKETPLACE_MESSAGE.ACCOUNT_ORDERS;

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_RECEIPTS,
);

const ReceiptsPage: FC = async (): Promise<ReactElement> => {
	const session = await requireAccountSession(
		MARKETPLACE_ACCOUNT_SECTION.RECEIPTS,
	);
	const receipts = await listAccountReceipts(
		await marketplaceDatabase(),
		session.customer.id,
	);
	return (
		<>
			<PageHeader
				eyebrow={ORDERS.RECEIPTS_EYEBROW}
				title={ORDERS.RECEIPTS_TITLE}
				description={ORDERS.RECEIPTS_DESCRIPTION}
			/>
			{A.isEmpty(receipts) ? (
				<EmptyState
					title={ORDERS.RECEIPTS_EMPTY_TITLE}
					body={ORDERS.RECEIPTS_EMPTY_BODY}
				/>
			) : (
				<div className={styles.receiptGrid}>
					{A.map(
						receipts,
						(order: TAccountOrder): ReactElement => (
							<ReceiptCard key={order.id} order={order} />
						),
					)}
				</div>
			)}
		</>
	);
};

export default ReceiptsPage;
