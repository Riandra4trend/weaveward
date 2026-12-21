import { useRouter } from "next/navigation";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";
import { ACCOUNT_REQUEST_METHOD } from "../_utils/account-request";
import { type TAccountForm, useAccountForm } from "./use-account-form";

export type TProfileValues = {
	name: string;
};

export const useProfileForm = (name: string): TAccountForm<TProfileValues> => {
	const router = useRouter();
	return useAccountForm<TProfileValues, unknown>({
		initial: { name },
		url: MARKETPLACE_API_ROUTE.ACCOUNT_PROFILE,
		method: ACCOUNT_REQUEST_METHOD.PATCH,
		toBody: (values: TProfileValues): TProfileValues => values,
		onSuccess: (): void => router.refresh(),
		clearOnSuccess: false,
	});
};
