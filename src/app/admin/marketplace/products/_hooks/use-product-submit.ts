"use client";

import { useRouter } from "next/navigation";
import {
	type RefObject,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import type {
	TAdminProductDetail,
	TAdminProductInputValues,
} from "@/lib/marketplace/admin";
import { HTTP_STATUS } from "@/shared/http";
import { ROUTE } from "@/shared/routes";
import type { TRequestMethod } from "../../../_constants/request";
import type { TAdminAlert } from "../../../_utils/admin-alert";
import type { TFieldErrors } from "../_utils/field-errors";
import { sendProduct } from "../_utils/product-request";

export type TProductSubmit = {
	busy: boolean;
	alert: TAdminAlert | null;
	fields: TFieldErrors;
	success: string | null;
	alertRef: RefObject<HTMLDivElement | null>;
	submit: (
		method: TRequestMethod,
		path: string,
		input: TAdminProductInputValues,
		successMessage: string,
	) => Promise<TAdminProductDetail | null>;
};

export const useProductSubmit = (): TProductSubmit => {
	const router = useRouter();
	const alertRef = useRef<HTMLDivElement | null>(null);
	const [busy, setBusy] = useState(false);
	const [alert, setAlert] = useState<TAdminAlert | null>(null);
	const [fields, setFields] = useState<TFieldErrors>({});
	const [success, setSuccess] = useState<string | null>(null);
	useEffect((): void => {
		if (alert) {
			alertRef.current?.focus();
		}
	}, [alert]);
	const submit = useCallback(
		async (
			method: TRequestMethod,
			path: string,
			input: TAdminProductInputValues,
			successMessage: string,
		): Promise<TAdminProductDetail | null> => {
			setBusy(true);
			setAlert(null);
			setSuccess(null);
			const result = await sendProduct(path, method, input);
			setBusy(false);
			if (result.ok) {
				setFields({});
				setSuccess(successMessage);
				return result.detail;
			}
			if (result.failure.status === HTTP_STATUS.UNAUTHORIZED) {
				router.replace(ROUTE.ADMIN_LOGIN);
			}
			setFields(result.failure.fields);
			setAlert(result.failure.alert);
			return null;
		},
		[router],
	);
	return { busy, alert, fields, success, alertRef, submit };
};
