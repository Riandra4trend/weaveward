import type { FC, ReactElement } from "react";
import type { TMarketplaceDelivery } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../../../../_constants/request";
import { ActionButton } from "../../../_components/action-button";
import {
	deliveryActionLabel,
	orderResendPath,
	resendBody,
} from "../_utils/order-detail";

type TDeliveryResendButtonProps = {
	orderNumber: string;
	delivery: TMarketplaceDelivery;
};

export const DeliveryResendButton: FC<TDeliveryResendButtonProps> = (
	props,
): ReactElement => (
	<ActionButton
		label={deliveryActionLabel(props.delivery.status)}
		path={orderResendPath(props.orderNumber)}
		method={REQUEST_METHOD.POST}
		body={resendBody(props.delivery)}
		success={MARKETPLACE_MESSAGE.ADMIN_ORDERS.RESEND_DONE}
	/>
);
