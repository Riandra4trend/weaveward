import { useRouter } from "next/navigation";
import { useState } from "react";
import {
	MARKETPLACE_API_ROUTE,
	MARKETPLACE_PATH,
} from "@/shared/marketplace-routes";
import {
	ACCOUNT_REQUEST_METHOD,
	requestAccountJson,
	toAccountRequestError,
} from "../_utils/account-request";

export type TSignOut = {
	pending: boolean;
	error: string | null;
	signOut: () => Promise<void>;
};

export const useSignOut = (): TSignOut => {
	const router = useRouter();
	const [pending, setPending] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);

	const signOut = async (): Promise<void> => {
		setPending(true);
		setError(null);
		try {
			await requestAccountJson<unknown>(
				MARKETPLACE_API_ROUTE.AUTH_LOGOUT,
				ACCOUNT_REQUEST_METHOD.POST,
				{},
			);
			router.replace(MARKETPLACE_PATH.ACCOUNT_LOGIN);
			router.refresh();
		} catch (cause) {
			setError(toAccountRequestError(cause).message);
			setPending(false);
		}
	};

	return { pending, error, signOut };
};
