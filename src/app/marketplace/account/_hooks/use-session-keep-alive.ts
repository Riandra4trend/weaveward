import { useEffect } from "react";
import { MARKETPLACE_API_ROUTE } from "@/shared/marketplace-routes";
import {
	ACCOUNT_REQUEST_METHOD,
	requestAccountJson,
} from "../_utils/account-request";

export const useSessionKeepAlive = (): void => {
	useEffect((): void => {
		requestAccountJson<unknown>(
			MARKETPLACE_API_ROUTE.AUTH_SESSION,
			ACCOUNT_REQUEST_METHOD.GET,
		).catch((): undefined => undefined);
	}, []);
};
