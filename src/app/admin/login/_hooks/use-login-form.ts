import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useState } from "react";
import { CMS_API_ROUTE } from "@/lib/cms/api-route";
import type { TCmsAdminState } from "@/lib/cms/types";
import { CMS_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { REQUEST_METHOD } from "../../_constants/request";
import { alertFrom, type TAdminAlert } from "../../_utils/admin-alert";
import { fetchCms, jsonRequest } from "../../_utils/cms-client";

export type TLoginForm = {
	configured: boolean | null;
	password: string;
	error: TAdminAlert | null;
	pending: boolean;
	showPassword: boolean;
	locked: boolean;
	changePassword: (password: string) => void;
	togglePassword: () => void;
	signIn: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};

export const useLoginForm = (): TLoginForm => {
	const router = useRouter();
	const [configured, setConfigured] = useState<boolean | null>(null);
	const [password, setPassword] = useState("");
	const [error, setError] = useState<TAdminAlert | null>(null);
	const [pending, setPending] = useState(false);
	const [showPassword, setShowPassword] = useState(false);

	useEffect((): (() => void) => {
		let cancelled = false;
		fetchCms<TCmsAdminState>(CMS_API_ROUTE.SESSION)
			.then((state): void => {
				if (cancelled) {
					return;
				}
				setConfigured(state.configured === true);
				if (state.authenticated) {
					router.replace(ROUTE.ADMIN);
				}
			})
			.catch((cause: unknown): void => {
				if (!cancelled) {
					setError(alertFrom(cause, CMS_MESSAGE.SHARED.UNREACHABLE));
				}
			});
		return (): void => {
			cancelled = true;
		};
	}, [router]);

	const signIn = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
		event.preventDefault();
		setPending(true);
		setError(null);
		try {
			await fetchCms(
				CMS_API_ROUTE.LOGIN,
				jsonRequest(REQUEST_METHOD.POST, { password }),
			);
			setPassword("");
			router.replace(ROUTE.ADMIN);
			router.refresh();
		} catch (cause) {
			setError(alertFrom(cause, CMS_MESSAGE.LOGIN.SIGN_IN_FAILED));
		} finally {
			setPending(false);
		}
	};

	return {
		configured,
		password,
		error,
		pending,
		showPassword,
		locked: pending || configured !== true,
		changePassword: (value): void => setPassword(value),
		togglePassword: (): void => setShowPassword(!showPassword),
		signIn,
	};
};
