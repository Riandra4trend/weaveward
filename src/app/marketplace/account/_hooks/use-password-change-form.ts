import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";
import { ACCOUNT_REQUEST_METHOD } from "../_utils/account-request";
import { type TAccountForm, useAccountForm } from "./use-account-form";

export type TPasswordChangeValues = {
	currentPassword: string;
	newPassword: string;
};

export const usePasswordChangeForm = (): TAccountForm<TPasswordChangeValues> =>
	useAccountForm<TPasswordChangeValues, unknown>({
		initial: { currentPassword: "", newPassword: "" },
		url: MARKETPLACE_API_ROUTE.ACCOUNT_PASSWORD,
		method: ACCOUNT_REQUEST_METHOD.POST,
		toBody: (values: TPasswordChangeValues): TPasswordChangeValues => values,
		onSuccess: (): void => undefined,
		clearOnSuccess: true,
	});
