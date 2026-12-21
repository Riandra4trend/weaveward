import { useState } from "react";
import { MARKETPLACE_ACCOUNT_API_ROUTE } from "@/shared/marketplace-account-routes";
import {
	ACCOUNT_REQUEST_METHOD,
	requestAccountJson,
	toAccountRequestError,
} from "../_utils/account-request";

export type TDownload = {
	pending: boolean;
	error: string | null;
	start: () => Promise<void>;
};

type TDownloadLink = {
	url: string;
	expiresAt: number;
};

export const useDownload = (entitlementId: string): TDownload => {
	const [pending, setPending] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);

	const start = async (): Promise<void> => {
		setPending(true);
		setError(null);
		try {
			const link = await requestAccountJson<TDownloadLink>(
				MARKETPLACE_ACCOUNT_API_ROUTE.DOWNLOADS,
				ACCOUNT_REQUEST_METHOD.POST,
				{ entitlementId },
			);
			window.location.assign(link.url);
		} catch (cause) {
			setError(toAccountRequestError(cause).message);
		} finally {
			setPending(false);
		}
	};

	return { pending, error, start };
};
