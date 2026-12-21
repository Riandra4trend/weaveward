import Link from "next/link";
import type { FC, ReactElement } from "react";
import { useId } from "react";
import { CHECKOUT_FIELD } from "@/lib/marketplace/checkout/schema";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import type { TCheckoutForm } from "../_hooks/use-checkout-form";
import styles from "../checkout.module.css";

type TReviewSectionProps = {
	form: TCheckoutForm;
};

const COPY = MARKETPLACE_MESSAGE.CHECKOUT;

export const ReviewSection: FC<TReviewSectionProps> = (props): ReactElement => {
	const errorId = useId();
	const error = props.form.errors[CHECKOUT_FIELD.LICENSE_ACCEPTED] ?? null;
	return (
		<fieldset className={styles.step}>
			<legend className={styles.stepTitle}>
				<span className={styles.stepNumber} aria-hidden="true">
					3
				</span>
				{COPY.STEP_REVIEW}
			</legend>
			<label className={styles.consent}>
				<input
					type="checkbox"
					className={styles.checkbox}
					checked={props.form.licenseAccepted}
					aria-invalid={error !== null}
					aria-describedby={error ? errorId : undefined}
					onChange={(event): void =>
						props.form.setLicenseAccepted(event.target.checked)
					}
				/>
				<span>{COPY.LICENSE_ACCEPT}</span>
			</label>
			<Link
				href={MARKETPLACE_PATH.LICENSES}
				className={styles.inlineLink}
				target="_blank"
			>
				{COPY.LICENSE_LINK}
			</Link>
			{error ? (
				<p id={errorId} className={styles.error}>
					{error}
				</p>
			) : null}
		</fieldset>
	);
};
