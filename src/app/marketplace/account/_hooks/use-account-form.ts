import { D, O, pipe } from "@mobily/ts-belt";
import { type FormEvent, useState } from "react";
import {
	requestAccountJson,
	type TAccountRequestMethod,
	type TFieldErrors,
	toAccountRequestError,
} from "../_utils/account-request";

export type TAccountFormConfig<TValues, TResult> = {
	initial: TValues;
	url: string;
	method: TAccountRequestMethod;
	toBody: (values: TValues) => unknown;
	onSuccess: (result: TResult) => void;
	clearOnSuccess: boolean;
};

export type TAccountForm<TValues> = {
	values: TValues;
	pending: boolean;
	succeeded: boolean;
	error: string | null;
	fieldError: (field: string) => string | null;
	change: <TKey extends keyof TValues>(
		field: TKey,
		value: TValues[TKey],
	) => void;
	submit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};

const NO_FIELD_ERRORS: TFieldErrors = {};

export const useAccountForm = <TValues, TResult>(
	config: TAccountFormConfig<TValues, TResult>,
): TAccountForm<TValues> => {
	const [values, setValues] = useState<TValues>(config.initial);
	const [pending, setPending] = useState<boolean>(false);
	const [succeeded, setSucceeded] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [fieldErrors, setFieldErrors] = useState<TFieldErrors>(NO_FIELD_ERRORS);

	const change = <TKey extends keyof TValues>(
		field: TKey,
		value: TValues[TKey],
	): void => {
		setValues((current: TValues): TValues => ({ ...current, [field]: value }));
		setSucceeded(false);
	};

	const submit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
		event.preventDefault();
		setPending(true);
		setSucceeded(false);
		setError(null);
		setFieldErrors(NO_FIELD_ERRORS);
		try {
			const result = await requestAccountJson<TResult>(
				config.url,
				config.method,
				config.toBody(values),
			);
			setSucceeded(true);
			if (config.clearOnSuccess) {
				setValues(config.initial);
			}
			config.onSuccess(result);
		} catch (cause) {
			const failure = toAccountRequestError(cause);
			setError(failure.message);
			setFieldErrors(failure.fields);
		} finally {
			setPending(false);
		}
	};

	return {
		values,
		pending,
		succeeded,
		error,
		fieldError: (field: string): string | null =>
			pipe(D.get(fieldErrors, field), O.toNullable),
		change,
		submit,
	};
};
