"use client";

import type { FC, ReactElement } from "react";
import { LEAD_FIELD } from "@/lib/leads/contract";
import { CONTACT_MESSAGE } from "@/messages";
import {
	BUDGET_FIELD,
	BUDGET_OPTIONS,
	COMPANY_FIELD,
	EMAIL_FIELD,
	MESSAGE_FIELD,
	NAME_FIELD,
	SERVICE_FIELD,
	type TSelectOption,
	WHATSAPP_FIELD,
} from "../_constants/form-fields";
import { useContactForm } from "../_hooks/use-contact-form";
import { useRequestedService } from "../_hooks/use-requested-service";
import styles from "../contact.module.css";
import { ConsentField } from "./consent-field";
import { FormAlert } from "./form-alert";
import { HoneypotField } from "./honeypot-field";
import { MessageField } from "./message-field";
import { SelectField } from "./select-field";
import { TextField } from "./text-field";
import { TurnstileField } from "./turnstile-field";

export type TContactFormProps = {
	services: readonly TSelectOption[];
};

export const ContactForm: FC<TContactFormProps> = (props): ReactElement => {
	const form = useContactForm();
	const serviceRef = useRequestedService(props.services);
	return (
		<form
			onSubmit={form.submit}
			className={styles.form}
			aria-busy={form.pending}
		>
			<div className={styles.formIntro}>
				<h2>{CONTACT_MESSAGE.FORM_TITLE}</h2>
				<p>{CONTACT_MESSAGE.FORM_DESCRIPTION}</p>
			</div>
			{form.alert && <FormAlert alert={form.alert} alertRef={form.alertRef} />}
			<div className={styles.formGrid}>
				<TextField config={NAME_FIELD} error={form.fields[LEAD_FIELD.NAME]} />
				<TextField
					config={COMPANY_FIELD}
					error={form.fields[LEAD_FIELD.COMPANY]}
				/>
				<TextField config={EMAIL_FIELD} error={form.fields[LEAD_FIELD.EMAIL]} />
				<TextField
					config={WHATSAPP_FIELD}
					error={form.fields[LEAD_FIELD.WHATSAPP]}
				/>
				<SelectField
					config={SERVICE_FIELD}
					options={props.services}
					selectRef={serviceRef}
					error={form.fields[LEAD_FIELD.SERVICE]}
				/>
				<SelectField
					config={BUDGET_FIELD}
					options={BUDGET_OPTIONS}
					error={form.fields[LEAD_FIELD.BUDGET]}
				/>
			</div>
			<MessageField
				config={MESSAGE_FIELD}
				error={form.fields[LEAD_FIELD.MESSAGE]}
			/>
			<HoneypotField />
			<ConsentField error={form.fields[LEAD_FIELD.CONSENT]} />
			{form.turnstile.enabled && (
				<TurnstileField
					turnstile={form.turnstile}
					onUnavailable={form.showTurnstileError}
					error={form.fields[LEAD_FIELD.TURNSTILE_TOKEN]}
				/>
			)}
			<button
				className="button button-primary"
				type="submit"
				disabled={form.blocked}
			>
				{form.pending ? CONTACT_MESSAGE.SUBMITTING : CONTACT_MESSAGE.SUBMIT}
				<span aria-hidden="true">{CONTACT_MESSAGE.ARROW_EXTERNAL}</span>
			</button>
			<p className={styles.formNote}>{CONTACT_MESSAGE.FORM_NOTE}</p>
			<noscript>
				<p className={styles.error}>{CONTACT_MESSAGE.NOSCRIPT}</p>
			</noscript>
		</form>
	);
};
