import { type ChangeEvent, useState } from "react";
import { MARKETPLACE_ACCOUNT_API_ROUTE } from "@/shared/marketplace-account-routes";
import {
	ACCOUNT_REQUEST_METHOD,
	requestAccountJson,
	toAccountRequestError,
} from "../_utils/account-request";

export type TProductUpdates = {
	enabled: boolean;
	pending: boolean;
	saved: boolean;
	error: string | null;
	toggle: (event: ChangeEvent<HTMLInputElement>) => Promise<void>;
};

type TPreferencesResult = {
	productUpdates: boolean;
};

export const useProductUpdates = (initial: boolean): TProductUpdates => {
	const [enabled, setEnabled] = useState<boolean>(initial);
	const [pending, setPending] = useState<boolean>(false);
	const [saved, setSaved] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);

	const toggle = async (
		event: ChangeEvent<HTMLInputElement>,
	): Promise<void> => {
		const next = event.target.checked;
		setEnabled(next);
		setPending(true);
		setSaved(false);
		setError(null);
		try {
			const result = await requestAccountJson<TPreferencesResult>(
				MARKETPLACE_ACCOUNT_API_ROUTE.ACCOUNT_PREFERENCES,
				ACCOUNT_REQUEST_METHOD.PUT,
				{ productUpdates: next },
			);
			setEnabled(result.productUpdates);
			setSaved(true);
		} catch (cause) {
			setEnabled(!next);
			setError(toAccountRequestError(cause).message);
		} finally {
			setPending(false);
		}
	};

	return { enabled, pending, saved, error, toggle };
};
