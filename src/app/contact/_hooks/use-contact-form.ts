import { S } from "@mobily/ts-belt";
import { useRouter } from "next/navigation";
import { type FormEvent, type RefObject, useRef, useState } from "react";
import { match } from "ts-pattern";
import type { TErrorFields } from "@/lib/http";
import { CONTACT_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { LEAD_OUTCOME, type TLeadFailure } from "../_constants/lead-outcome";
import { leadPayload } from "../_utils/lead-payload";
import { postLead } from "../_utils/post-lead";
import { storeReceipt } from "../_utils/receipt";
import { type TTurnstileState, useTurnstile } from "./use-turnstile";

export type TFormAlert = {
	message: string;
	reference?: string;
};

export type TContactFormState = {
	pending: boolean;
	blocked: boolean;
	alert: TFormAlert | null;
	fields: TErrorFields;
	alertRef: RefObject<HTMLDivElement | null>;
	turnstile: TTurnstileState;
	showTurnstileError: () => void;
	submit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};

export const useContactForm = (): TContactFormState => {
	const router = useRouter();
	const [pending, setPending] = useState(false);
	const [alert, setAlert] = useState<TFormAlert | null>(null);
	const [fields, setFields] = useState<TErrorFields>({});
	const alertRef = useRef<HTMLDivElement>(null);

	const showTurnstileError = (): void =>
		setAlert({ message: CONTACT_MESSAGE.TURNSTILE_UNAVAILABLE });
	const turnstile = useTurnstile(showTurnstileError);

	const fail = (failure: TLeadFailure): void => {
		setAlert({ message: failure.message, reference: failure.reference });
		setFields(failure.fields);
		setPending(false);
		turnstile.reset();
		requestAnimationFrame((): void => alertRef.current?.focus());
	};

	const succeed = (reference: string): void => {
		storeReceipt(reference);
		router.push(ROUTE.CONTACT_THANK_YOU);
	};

	const submit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
		event.preventDefault();
		if (pending) {
			return;
		}
		setPending(true);
		setAlert(null);
		setFields({});
		const payload = leadPayload(
			new FormData(event.currentTarget),
			turnstile.token,
			window.location,
		);
		match(await postLead(payload))
			.with({ kind: LEAD_OUTCOME.SAVED }, (saved): void =>
				succeed(saved.reference),
			)
			.with({ kind: LEAD_OUTCOME.FAILED }, (failed): void =>
				fail(failed.failure),
			)
			.exhaustive();
	};

	return {
		pending,
		blocked: pending || (turnstile.enabled && S.isEmpty(turnstile.token)),
		alert,
		fields,
		alertRef,
		turnstile,
		showTurnstileError,
		submit,
	};
};
