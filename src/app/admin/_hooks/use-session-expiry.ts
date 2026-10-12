import { useEffect } from "react";
import { ROUTE } from "@/shared/routes";
import { SESSION_EXPIRED_EVENT } from "../_constants/request";
import type { TAppRouter } from "../_utils/types";

export const useSessionExpiry = (router: TAppRouter): void => {
	useEffect((): (() => void) => {
		const expired = (): void => router.replace(ROUTE.ADMIN_LOGIN);
		window.addEventListener(SESSION_EXPIRED_EVENT, expired);
		return (): void =>
			window.removeEventListener(SESSION_EXPIRED_EVENT, expired);
	}, [router]);
};
