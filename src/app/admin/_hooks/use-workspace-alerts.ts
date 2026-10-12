import { useState } from "react";
import { alertFrom, alertOf, type TAdminAlert } from "../_utils/admin-alert";

export type TWorkspaceAlerts = {
	error: TAdminAlert | null;
	notice: string;
	fail: (cause: unknown, fallback: string) => void;
	warn: (message: string) => void;
	announce: (notice: string) => void;
	clearError: () => void;
	clearNotice: () => void;
	clear: () => void;
};

export const useWorkspaceAlerts = (): TWorkspaceAlerts => {
	const [error, setError] = useState<TAdminAlert | null>(null);
	const [notice, setNotice] = useState("");
	return {
		error,
		notice,
		fail: (cause, fallback): void => setError(alertFrom(cause, fallback)),
		warn: (message): void => setError(alertOf(message)),
		announce: (message): void => setNotice(message),
		clearError: (): void => setError(null),
		clearNotice: (): void => setNotice(""),
		clear: (): void => {
			setError(null);
			setNotice("");
		},
	};
};
