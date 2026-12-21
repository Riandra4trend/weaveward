import type { FC, ReactElement } from "react";
import { listAdminDeliveries, listAdminEmails } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import { PageHeader } from "../_components/page-header";
import { firstParams, type TPageSearchParams } from "../_utils/search-params";
import { requireAdminPage } from "../_utils/require-admin";
import { DeliveriesSection } from "./_components/deliveries-section";
import { EmailsSection } from "./_components/emails-section";
import { emailOrderNumbers } from "./_utils/email-order-numbers";
import { deliveryQuery, emailQuery } from "./_utils/queries";

type TDeliveriesPageProps = {
	searchParams: TPageSearchParams;
};

const M = MARKETPLACE_MESSAGE.ADMIN_DELIVERIES;

const DeliveriesPage: FC<TDeliveriesPageProps> = async (
	props,
): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const params = firstParams(await props.searchParams);
	const basePath = adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.DELIVERIES);
	const deliveries = await listAdminDeliveries(db, deliveryQuery(params));
	const emails = await listAdminEmails(db, emailQuery(params));
	const orderNumbers = await emailOrderNumbers(db, emails.items);
	return (
		<>
			<PageHeader
				eyebrow={M.EYEBROW}
				title={M.PAGE_TITLE}
				description={M.PAGE_DESCRIPTION}
			/>
			<DeliveriesSection
				basePath={basePath}
				params={params}
				deliveries={deliveries}
			/>
			<EmailsSection
				basePath={basePath}
				params={params}
				emails={emails}
				orderNumbers={orderNumbers}
			/>
		</>
	);
};

export default DeliveriesPage;
