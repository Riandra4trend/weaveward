"use client";

import { D, S } from "@mobily/ts-belt";
import { useCallback, useState } from "react";
import {
	CHECKOUT_FIELD,
	type TCheckoutField,
} from "@/lib/marketplace/checkout/schema";
import {
	PAYMENT_METHOD,
	type TPaymentMethod,
} from "@/lib/marketplace/payments/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";

export type TCheckoutCustomer = {
	email: string;
	name: string;
};

export type TCheckoutFieldErrors = Partial<Record<TCheckoutField, string>>;

export type TCheckoutForm = {
	email: string;
	name: string;
	method: TPaymentMethod;
	licenseAccepted: boolean;
	errors: TCheckoutFieldErrors;
	setEmail: (value: string) => void;
	setName: (value: string) => void;
	setMethod: (value: TPaymentMethod) => void;
	setLicenseAccepted: (value: boolean) => void;
	setErrors: (errors: TCheckoutFieldErrors) => void;
	validate: () => boolean;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COPY = MARKETPLACE_MESSAGE.CHECKOUT;

export const useCheckoutForm = (
	customer: TCheckoutCustomer | null,
): TCheckoutForm => {
	const [email, setEmailValue] = useState<string>(customer?.email ?? "");
	const [name, setNameValue] = useState<string>(customer?.name ?? "");
	const [method, setMethod] = useState<TPaymentMethod>(PAYMENT_METHOD.QRIS);
	const [licenseAccepted, setLicenseValue] = useState<boolean>(false);
	const [errors, setErrors] = useState<TCheckoutFieldErrors>({});
	const clearError = useCallback((field: TCheckoutField): void => {
		setErrors(
			(current: TCheckoutFieldErrors): TCheckoutFieldErrors =>
				D.deleteKey(current, field),
		);
	}, []);
	const setEmail = useCallback(
		(value: string): void => {
			setEmailValue(value);
			clearError(CHECKOUT_FIELD.EMAIL);
		},
		[clearError],
	);
	const setName = useCallback(
		(value: string): void => {
			setNameValue(value);
			clearError(CHECKOUT_FIELD.NAME);
		},
		[clearError],
	);
	const setLicenseAccepted = useCallback(
		(value: boolean): void => {
			setLicenseValue(value);
			clearError(CHECKOUT_FIELD.LICENSE_ACCEPTED);
		},
		[clearError],
	);
	const validate = useCallback((): boolean => {
		const next: TCheckoutFieldErrors = {
			...(customer === null && !EMAIL_PATTERN.test(S.trim(email))
				? { [CHECKOUT_FIELD.EMAIL]: COPY.EMAIL_REQUIRED }
				: {}),
			...(S.isEmpty(S.trim(name))
				? { [CHECKOUT_FIELD.NAME]: COPY.NAME_REQUIRED }
				: {}),
			...(licenseAccepted
				? {}
				: { [CHECKOUT_FIELD.LICENSE_ACCEPTED]: COPY.LICENSE_REQUIRED }),
		};
		setErrors(next);
		return D.isEmpty(next);
	}, [customer, email, name, licenseAccepted]);
	return {
		email,
		name,
		method,
		licenseAccepted,
		errors,
		setEmail,
		setName,
		setMethod,
		setLicenseAccepted,
		setErrors,
		validate,
	};
};
