import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";
import { ACCOUNT_REQUEST_METHOD } from "../_utils/account-request";
import { type TAccountForm, useAccountForm } from "./use-account-form";

export type TForgotValues = {
	email: string;
};

export const useForgotForm = (): TAccountForm<TForgotValues> =>
	useAccountForm<TForgotValues, unknown>({
		initial: { email: "" },
		url: MARKETPLACE_API_ROUTE.AUTH_FORGOT,
		method: ACCOUNT_REQUEST_METHOD.POST,
		toBody: (values: TForgotValues): TForgotValues => values,
		onSuccess: (): void => undefined,
		clearOnSuccess: true,
	});
