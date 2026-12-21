import type { FC, ReactElement } from "react";
import { getAdminOrder } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PageHeader } from "../../_components/page-header";
import { fillTemplate, formatDateTime } from "../../_utils/format";
import { orNotFound } from "../../_utils/or-not-found";
import { requireAdminPage } from "../../_utils/require-admin";
import { OrderActions } from "./_components/order-actions";
import { OrderDeliveries } from "./_components/order-deliveries";
import { OrderEmails } from "./_components/order-emails";
import { OrderEntitlements } from "./_components/order-entitlements";
import { OrderItems } from "./_components/order-items";
import { OrderSummary } from "./_components/order-summary";
import { PaymentEvents } from "./_components/payment-events";

type TOrderDetailPageProps = {
	params: Promise<{ number: string }>;
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;

const OrderDetailPage: FC<TOrderDetailPageProps> = async (
	props,
): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const params = await props.params;
	const detail = await orNotFound(getAdminOrder(db, params.number));
	const order = detail.order;
	return (
		<>
			<PageHeader
				eyebrow={M.DETAIL_EYEBROW}
				title={order.orderNumber}
				description={fillTemplate(M.DETAIL_DESCRIPTION, {
					created: formatDateTime(order.createdAt),
					email: order.email,
				})}
				actions={<OrderActions detail={detail} />}
			/>
			<OrderSummary order={order} />
			<OrderItems order={order} />
			<PaymentEvents events={detail.paymentEvents} />
			<OrderEntitlements entitlements={detail.entitlements} />
			<OrderDeliveries
				orderNumber={order.orderNumber}
				deliveries={detail.deliveries}
			/>
			<OrderEmails emails={detail.emails} />
		</>
	);
};

export default OrderDetailPage;
