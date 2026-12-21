import type { FC, ReactElement } from "react";
import { ORDER_LIMIT } from "@/lib/marketplace/constants/pricing";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../cart.module.css";

type TQuantityStepperProps = {
	name: string;
	quantity: number;
	onChange: (quantity: number) => void;
};

const COPY = MARKETPLACE_MESSAGE.CART;

export const QuantityStepper: FC<TQuantityStepperProps> = (
	props,
): ReactElement => (
	<div className={styles.stepper}>
		<button
			type="button"
			className={styles.stepButton}
			aria-label={COPY.DECREASE(props.name)}
			disabled={props.quantity <= 1}
			onClick={(): void => props.onChange(props.quantity - 1)}
		>
			<span aria-hidden="true">-</span>
		</button>
		<output className={styles.stepValue} aria-live="polite">
			{props.quantity}
		</output>
		<button
			type="button"
			className={styles.stepButton}
			aria-label={COPY.INCREASE(props.name)}
			disabled={props.quantity >= ORDER_LIMIT.MAX_QUANTITY}
			onClick={(): void => props.onChange(props.quantity + 1)}
		>
			<span aria-hidden="true">+</span>
		</button>
	</div>
);
