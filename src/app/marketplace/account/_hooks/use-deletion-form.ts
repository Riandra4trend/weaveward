import { useRouter } from "next/navigation";
import { MARKETPLACE_ACCOUNT_API_ROUTE } from "@/shared/marketplace-account-routes";
import { ACCOUNT_REQUEST_METHOD } from "../_utils/account-request";
import { type TAccountForm, useAccountForm } from "./use-account-form";

export type TDeletionValues = {
	password: string;
	reason: string;
};

export const useDeletionForm = (): TAccountForm<TDeletionValues> => {
	const router = useRouter();
	return useAccountForm<TDeletionValues, unknown>({
		initial: { password: "", reason: "" },
		url: MARKETPLACE_ACCOUNT_API_ROUTE.ACCOUNT_DELETION,
		method: ACCOUNT_REQUEST_METHOD.POST,
		toBody: (values: TDeletionValues): TDeletionValues => values,
		onSuccess: (): void => router.refresh(),
		clearOnSuccess: true,
	});
};
