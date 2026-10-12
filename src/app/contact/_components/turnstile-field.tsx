import Script from "next/script";
import type { FC, ReactElement } from "react";
import { LEAD_FIELD } from "@/lib/leads/contract";
import { TURNSTILE_SCRIPT_URL } from "../_constants/turnstile";
import type { TTurnstileState } from "../_hooks/use-turnstile";
import { FieldError } from "./field-error";

export type TTurnstileFieldProps = {
	turnstile: TTurnstileState;
	onUnavailable: () => void;
	error?: string;
};

export const TurnstileField: FC<TTurnstileFieldProps> = (
	props,
): ReactElement => (
	<>
		<Script
			src={TURNSTILE_SCRIPT_URL}
			onReady={props.turnstile.render}
			onError={props.onUnavailable}
		/>
		<div ref={props.turnstile.widgetRef} />
		{props.error && (
			<FieldError name={LEAD_FIELD.TURNSTILE_TOKEN} error={props.error} />
		)}
	</>
);
