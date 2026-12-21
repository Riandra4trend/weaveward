import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";
import { ACCOUNT_REQUEST_METHOD } from "../_utils/account-request";
import { type TAccountForm, useAccountForm } from "./use-account-form";

export type TRegisterValues = {
	name: string;
	email: string;
	password: string;
	consent: boolean;
};

export const useRegisterForm = (): TAccountForm<TRegisterValues> =>
	useAccountForm<TRegisterValues, unknown>({
		initial: { name: "", email: "", password: "", consent: false },
		url: MARKETPLACE_API_ROUTE.AUTH_REGISTER,
		method: ACCOUNT_REQUEST_METHOD.POST,
		toBody: (values: TRegisterValues): TRegisterValues => values,
		onSuccess: (): void => undefined,
		clearOnSuccess: true,
	});
