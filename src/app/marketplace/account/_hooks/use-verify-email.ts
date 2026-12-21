import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";
import {
	ACCOUNT_REQUEST_METHOD,
	requestAccountJson,
	toAccountRequestError,
} from "../_utils/account-request";

export const VERIFY_STATE = {
	PENDING: "pending",
	SUCCESS: "success",
	ERROR: "error",
} as const;

export type TVerifyState = (typeof VERIFY_STATE)[keyof typeof VERIFY_STATE];

export type TVerifyEmail = {
	state: TVerifyState;
	error: string | null;
};

export const useVerifyEmail = (token: string): TVerifyEmail => {
	const router = useRouter();
	const started = useRef<boolean>(false);
	const [state, setState] = useState<TVerifyState>(VERIFY_STATE.PENDING);
	const [error, setError] = useState<string | null>(null);

	useEffect((): void => {
		if (started.current) {
			return;
		}
		started.current = true;
		requestAccountJson<unknown>(
			MARKETPLACE_API_ROUTE.AUTH_VERIFY,
			ACCOUNT_REQUEST_METHOD.POST,
			{ token },
		)
			.then((): void => {
				setState(VERIFY_STATE.SUCCESS);
				router.refresh();
			})
			.catch((cause: unknown): void => {
				setError(toAccountRequestError(cause).message);
				setState(VERIFY_STATE.ERROR);
			});
	}, [token, router]);

	return { state, error };
};
