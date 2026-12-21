import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";
import { ACCOUNT_REQUEST_METHOD } from "../_utils/account-request";
import { type TAccountForm, useAccountForm } from "./use-account-form";

export type TResetValues = {
	password: string;
};

type TResetBody = TResetValues & {
	token: string;
};

export const useResetForm = (token: string): TAccountForm<TResetValues> =>
	useAccountForm<TResetValues, unknown>({
		initial: { password: "" },
		url: MARKETPLACE_API_ROUTE.AUTH_RESET,
		method: ACCOUNT_REQUEST_METHOD.POST,
		toBody: (values: TResetValues): TResetBody => ({ ...values, token }),
		onSuccess: (): void => undefined,
		clearOnSuccess: true,
	});
