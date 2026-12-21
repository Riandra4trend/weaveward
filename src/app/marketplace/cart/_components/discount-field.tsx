"use client";

import type { FC, FormEvent, ReactElement } from "react";
import { useId } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import type { TDiscountCodeState } from "../_hooks/use-discount-code";
import styles from "../cart.module.css";

type TDiscountFieldProps = {
	discount: TDiscountCodeState;
	quoteError: string | null;
};

const COPY = MARKETPLACE_MESSAGE.CART;

export const DiscountField: FC<TDiscountFieldProps> = (props): ReactElement => {
	const inputId = useId();
	const messageId = useId();
	const error = props.discount.error ?? props.quoteError;
	const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
		event.preventDefault();
		props.discount.apply();
	};
	if (props.discount.applied !== "" && props.quoteError === null) {
		return (
			<div className={styles.discountApplied}>
				<p role="status" className={styles.discountNotice}>
					{COPY.DISCOUNT_APPLIED(props.discount.applied)}
				</p>
				<button
					type="button"
					className={styles.textButton}
					onClick={props.discount.clear}
				>
					{COPY.DISCOUNT_REMOVE}
				</button>
			</div>
		);
	}
	return (
		<form className={styles.discount} onSubmit={onSubmit} noValidate>
			<label htmlFor={inputId} className={styles.discountLabel}>
				{COPY.DISCOUNT_LABEL}
			</label>
			<div className={styles.discountRow}>
				<input
					id={inputId}
					className={styles.input}
					value={props.discount.input}
					placeholder={COPY.DISCOUNT_PLACEHOLDER}
					autoComplete="off"
					autoCapitalize="characters"
					spellCheck={false}
					aria-invalid={error !== null}
					aria-describedby={error ? messageId : undefined}
					onChange={(event): void =>
						props.discount.setInput(event.target.value)
					}
				/>
				<button
					type="submit"
					className={styles.applyButton}
					disabled={
						props.discount.pending || props.discount.input.trim() === ""
					}
				>
					{props.discount.pending
						? COPY.DISCOUNT_APPLYING
						: COPY.DISCOUNT_APPLY}
				</button>
			</div>
			<p id={messageId} className={styles.fieldError} aria-live="polite">
				{error ?? ""}
			</p>
		</form>
	);
};
