import { useState } from "react";
import { MARKETPLACE_ACCOUNT_API_ROUTE } from "@/shared/marketplace-account-routes";
import {
	ACCOUNT_REQUEST_METHOD,
	requestAccountJson,
	toAccountRequestError,
} from "../_utils/account-request";

export type TResendVerification = {
	pending: boolean;
	sent: boolean;
	error: string | null;
	resend: () => Promise<void>;
};

export const useResendVerification = (): TResendVerification => {
	const [pending, setPending] = useState<boolean>(false);
	const [sent, setSent] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);

	const resend = async (): Promise<void> => {
		setPending(true);
		setSent(false);
		setError(null);
		try {
			await requestAccountJson<unknown>(
				MARKETPLACE_ACCOUNT_API_ROUTE.AUTH_VERIFY_RESEND,
				ACCOUNT_REQUEST_METHOD.POST,
				{},
			);
			setSent(true);
		} catch (cause) {
			setError(toAccountRequestError(cause).message);
		} finally {
			setPending(false);
		}
	};

	return { pending, sent, error, resend };
};
