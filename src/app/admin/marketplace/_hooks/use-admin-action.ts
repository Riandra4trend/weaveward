"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_STATUS } from "@/shared/http";
import { ROUTE } from "@/shared/routes";
import type { TRequestMethod } from "../../_constants/request";
import { alertFrom, type TAdminAlert } from "../../_utils/admin-alert";
import { ECmsRequestError } from "../../_utils/cms-request-error";
import { adminRequest } from "../_utils/admin-request";

export type TAdminActionRequest = {
	path: string;
	method: TRequestMethod;
	body?: unknown;
	success?: string;
};

export type TAdminAction = {
	busy: boolean;
	error: TAdminAlert | null;
	success: string | null;
	run: <T>(request: TAdminActionRequest) => Promise<T | null>;
	reset: () => void;
};

export const useAdminAction = (): TAdminAction => {
	const router = useRouter();
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState<TAdminAlert | null>(null);
	const [success, setSuccess] = useState<string | null>(null);
	const reset = useCallback((): void => {
		setError(null);
		setSuccess(null);
	}, []);
	const run = useCallback(
		async <T>(request: TAdminActionRequest): Promise<T | null> => {
			setBusy(true);
			reset();
			try {
				const result = await adminRequest<T>(
					request.path,
					request.method,
					request.body,
				);
				setSuccess(request.success ?? MARKETPLACE_MESSAGE.ADMIN.SAVED);
				router.refresh();
				return result;
			} catch (cause) {
				if (
					cause instanceof ECmsRequestError &&
					cause.status === HTTP_STATUS.UNAUTHORIZED
				) {
					router.replace(ROUTE.ADMIN_LOGIN);
				}
				setError(alertFrom(cause, MARKETPLACE_MESSAGE.ADMIN.ACTION_FAILED));
				return null;
			} finally {
				setBusy(false);
			}
		},
		[reset, router],
	);
	return { busy, error, success, run, reset };
};
