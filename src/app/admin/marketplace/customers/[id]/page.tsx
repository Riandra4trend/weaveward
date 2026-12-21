import type { FC, ReactElement } from "react";
import { getAdminCustomer } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PageHeader } from "../../_components/page-header";
import { orNotFound } from "../../_utils/or-not-found";
import { requireAdminPage } from "../../_utils/require-admin";
import styles from "../../marketplace-admin.module.css";
import { CustomerAccess } from "./_components/customer-access";
import { CustomerEntitlements } from "./_components/customer-entitlements";
import { CustomerOrders } from "./_components/customer-orders";
import { CustomerProfile } from "./_components/customer-profile";

type TCustomerDetailPageProps = {
	params: Promise<{ id: string }>;
};

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;

const CustomerDetailPage: FC<TCustomerDetailPageProps> = async (
	props,
): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const params = await props.params;
	const detail = await orNotFound(getAdminCustomer(db, params.id, Date.now()));
	return (
		<>
			<PageHeader
				eyebrow={M.DETAIL_EYEBROW}
				title={detail.customer.name || detail.customer.email}
				description={detail.customer.email}
			/>
			<div className={styles.grid2}>
				<CustomerProfile customer={detail.customer} />
				<CustomerAccess detail={detail} />
			</div>
			<CustomerOrders orders={detail.orders} />
			<CustomerEntitlements
				customerId={detail.customer.id}
				entitlements={detail.entitlements}
			/>
		</>
	);
};

export default CustomerDetailPage;
