import Link from "next/link";
import type { FC, ReactElement } from "react";
import { CHECKOUT_FIELD } from "@/lib/marketplace/checkout/schema";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import type { TCheckoutForm } from "../_hooks/use-checkout-form";
import styles from "../checkout.module.css";
import { TextField } from "./text-field";

type TContactSectionProps = {
	form: TCheckoutForm;
	signedIn: boolean;
};

const COPY = MARKETPLACE_MESSAGE.CHECKOUT;
const AUTOCOMPLETE = { EMAIL: "email", NAME: "name" } as const;
const INPUT_TYPE = { EMAIL: "email", TEXT: "text" } as const;

export const ContactSection: FC<TContactSectionProps> = (
	props,
): ReactElement => (
	<fieldset className={styles.step}>
		<legend className={styles.stepTitle}>
			<span className={styles.stepNumber} aria-hidden="true">
				1
			</span>
			{COPY.STEP_CONTACT}
		</legend>
		<div className={styles.fieldGrid}>
			<TextField
				label={COPY.EMAIL_LABEL}
				type={INPUT_TYPE.EMAIL}
				autoComplete={AUTOCOMPLETE.EMAIL}
				value={props.form.email}
				readOnly={props.signedIn}
				hint={
					props.signedIn ? COPY.EMAIL_HINT_SIGNED_IN : COPY.EMAIL_HINT_GUEST
				}
				error={props.form.errors[CHECKOUT_FIELD.EMAIL] ?? null}
				onChange={props.form.setEmail}
			/>
			<TextField
				label={COPY.NAME_LABEL}
				type={INPUT_TYPE.TEXT}
				autoComplete={AUTOCOMPLETE.NAME}
				value={props.form.name}
				readOnly={false}
				hint={COPY.NAME_HINT}
				error={props.form.errors[CHECKOUT_FIELD.NAME] ?? null}
				onChange={props.form.setName}
			/>
		</div>
		{props.signedIn ? null : (
			<p className={styles.accountPrompt}>
				<span>{COPY.ACCOUNT_PROMPT}</span>
				<Link href={MARKETPLACE_PATH.ACCOUNT_REGISTER}>
					{COPY.ACCOUNT_CREATE}
				</Link>
				<Link href={MARKETPLACE_PATH.ACCOUNT_LOGIN}>
					{COPY.ACCOUNT_SIGN_IN}
				</Link>
			</p>
		)}
	</fieldset>
);
