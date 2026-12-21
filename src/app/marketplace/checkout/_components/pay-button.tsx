import type { FC, ReactElement } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TCheckout } from "../_hooks/use-checkout";
import styles from "../checkout.module.css";

type TPayButtonProps = {
	checkout: TCheckout;
	formId: string;
};

const COPY = MARKETPLACE_MESSAGE.CHECKOUT;

export const PayButton: FC<TPayButtonProps> = (props): ReactElement => (
	<button
		type="submit"
		form={props.formId}
		className={`button button-primary ${styles.payButton}`}
		disabled={!props.checkout.canPay}
		aria-busy={props.checkout.submitting}
	>
		{props.checkout.submitting
			? COPY.PAYING
			: COPY.PAY(formatIdr(props.checkout.pricing.quote?.totalIdr ?? 0))}
	</button>
);
