import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import {
	listAccountPayments,
	type TAccountPayment,
} from "@/lib/marketplace/account";
import { marketplaceDatabase } from "@/lib/marketplace/database";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_ACCOUNT_SECTION } from "@/shared/marketplace-routes";
import { EmptyState } from "../../_components/empty-state";
import { PageHeader } from "../../_components/page-header";
import { accountMetadata } from "../../_utils/account-metadata";
import { requireAccountSession } from "../../_utils/account-session";
import { PaymentCard } from "../_components/payment-card";
import styles from "../sections.module.css";

const ORDERS = MARKETPLACE_MESSAGE.ACCOUNT_ORDERS;

export const metadata: Metadata = accountMetadata(
	MARKETPLACE_MESSAGE.ACCOUNT.META_PAYMENTS,
);

const PaymentsPage: FC = async (): Promise<ReactElement> => {
	const session = await requireAccountSession(
		MARKETPLACE_ACCOUNT_SECTION.PAYMENTS,
	);
	const payments = await listAccountPayments(
		await marketplaceDatabase(),
		session.customer.id,
	);
	return (
		<>
			<PageHeader
				eyebrow={ORDERS.PAYMENTS_EYEBROW}
				title={ORDERS.PAYMENTS_TITLE}
				description={ORDERS.PAYMENTS_DESCRIPTION}
			/>
			{A.isEmpty(payments) ? (
				<EmptyState
					title={ORDERS.PAYMENTS_EMPTY_TITLE}
					body={ORDERS.PAYMENTS_EMPTY_BODY}
				/>
			) : (
				<div className={styles.cardStack}>
					{A.map(
						payments,
						(payment: TAccountPayment): ReactElement => (
							<PaymentCard key={payment.orderNumber} payment={payment} />
						),
					)}
				</div>
			)}
		</>
	);
};

export default PaymentsPage;
