import { useRouter } from "next/navigation";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";
import { ACCOUNT_REQUEST_METHOD } from "../_utils/account-request";
import { type TAccountForm, useAccountForm } from "./use-account-form";

export type TLoginValues = {
	email: string;
	password: string;
};

export const useLoginForm = (returnTo: string): TAccountForm<TLoginValues> => {
	const router = useRouter();
	return useAccountForm<TLoginValues, unknown>({
		initial: { email: "", password: "" },
		url: MARKETPLACE_API_ROUTE.AUTH_LOGIN,
		method: ACCOUNT_REQUEST_METHOD.POST,
		toBody: (values: TLoginValues): TLoginValues => values,
		onSuccess: (): void => {
			router.replace(returnTo);
			router.refresh();
		},
		clearOnSuccess: false,
	});
};
