import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TPaymentMethod } from "@/lib/marketplace/payments/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TPaymentOption } from "../_constants/payment-options";
import styles from "../checkout.module.css";

type TPaymentMethodsProps = {
	options: TPaymentOption[];
	selected: TPaymentMethod;
	onSelect: (method: TPaymentMethod) => void;
};

const COPY = MARKETPLACE_MESSAGE.CHECKOUT;
const RADIO_NAME = "payment-method";

export const PaymentMethods: FC<TPaymentMethodsProps> = (
	props,
): ReactElement => (
	<fieldset className={styles.step}>
		<legend className={styles.stepTitle}>
			<span className={styles.stepNumber} aria-hidden="true">
				2
			</span>
			{COPY.STEP_PAYMENT}
		</legend>
		<p className={styles.hint}>{COPY.PAYMENT_LEGEND}</p>
		<div className={styles.methods}>
			{A.map(
				props.options,
				(option: TPaymentOption): ReactElement => (
					<label key={option.method} className={styles.method}>
						<input
							type="radio"
							name={RADIO_NAME}
							value={option.method}
							className={styles.methodInput}
							checked={props.selected === option.method}
							onChange={(): void => props.onSelect(option.method)}
						/>
						<span className={styles.methodBody}>
							<span className={styles.methodLabel}>{option.label}</span>
							<span className={styles.methodDetail}>{option.detail}</span>
						</span>
					</label>
				),
			)}
		</div>
		<p className={styles.secureNote}>{COPY.SECURE_NOTE}</p>
	</fieldset>
);
