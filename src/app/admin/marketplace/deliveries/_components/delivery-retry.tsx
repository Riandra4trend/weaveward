import type { FC, ReactElement } from "react";
import type { TAdminDelivery } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../../../_constants/request";
import { ActionButton } from "../../_components/action-button";
import {
	canRetryDelivery,
	deliveryRetryPath,
} from "../_utils/delivery-display";

type TDeliveryRetryProps = {
	delivery: TAdminDelivery;
};

const M = MARKETPLACE_MESSAGE.ADMIN_DELIVERIES;

export const DeliveryRetry: FC<TDeliveryRetryProps> = (
	props,
): ReactElement | null =>
	canRetryDelivery(props.delivery.status) ? (
		<ActionButton
			label={M.RETRY}
			path={deliveryRetryPath(props.delivery.id)}
			method={REQUEST_METHOD.POST}
			success={M.RETRY_SUCCESS}
		/>
	) : null;
