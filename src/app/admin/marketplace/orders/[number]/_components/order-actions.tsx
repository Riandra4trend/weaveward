import type { FC, ReactElement } from "react";
import type { TAdminOrderDetail } from "@/lib/marketplace/admin";
import { ORDER_STATUS } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../../../../_constants/request";
import { ActionButton } from "../../../_components/action-button";
import { ReasonActionButton } from "../../../_components/reason-action-button";
import { BUTTON_TONE } from "../../../_constants/tone";
import {
	filesDelivery,
	orderRefundPath,
	orderResendPath,
	receiptDelivery,
	resendBody,
} from "../_utils/order-detail";

type TOrderActionsProps = {
	detail: TAdminOrderDetail;
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;

export const OrderActions: FC<TOrderActionsProps> = (props): ReactElement => {
	const orderNumber = props.detail.order.orderNumber;
	const receipt = receiptDelivery(props.detail.deliveries);
	const files = filesDelivery(props.detail.deliveries);
	return (
		<>
			{receipt ? (
				<ActionButton
					label={M.RESEND_RECEIPT}
					path={orderResendPath(orderNumber)}
					method={REQUEST_METHOD.POST}
					body={resendBody(receipt)}
					success={M.RESEND_RECEIPT_DONE}
				/>
			) : null}
			{files ? (
				<ActionButton
					label={M.RESEND_FILES}
					path={orderResendPath(orderNumber)}
					method={REQUEST_METHOD.POST}
					body={resendBody(files)}
					success={M.RESEND_FILES_DONE}
				/>
			) : null}
			{props.detail.order.status === ORDER_STATUS.PAID ? (
				<ReasonActionButton
					label={M.REFUND}
					path={orderRefundPath(orderNumber)}
					method={REQUEST_METHOD.POST}
					title={M.REFUND_TITLE}
					message={M.REFUND_MESSAGE}
					reasonLabel={M.REFUND_REASON_LABEL}
					reasonHint={M.REFUND_REASON_HINT}
					success={M.REFUND_DONE}
					tone={BUTTON_TONE.DANGER}
				/>
			) : null}
		</>
	);
};
