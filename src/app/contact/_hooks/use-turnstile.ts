import { S } from "@mobily/ts-belt";
import { type RefObject, useRef, useState } from "react";
import { LEAD_TURNSTILE_ACTION } from "@/lib/leads/contract";
import {
	TURNSTILE_SITE_KEY,
	TURNSTILE_SIZE,
	TURNSTILE_THEME,
} from "../_constants/turnstile";
import { turnstileApi } from "../_utils/turnstile-api";

export type TTurnstileState = {
	enabled: boolean;
	token: string;
	widgetRef: RefObject<HTMLDivElement | null>;
	render: () => void;
	reset: () => void;
};

export const useTurnstile = (onUnavailable: () => void): TTurnstileState => {
	const [token, setToken] = useState("");
	const widgetRef = useRef<HTMLDivElement>(null);
	const widgetId = useRef<string | undefined>(undefined);

	const clearToken = (): void => setToken("");

	const render = (): void => {
		const api = turnstileApi();
		if (!widgetRef.current || !api || widgetId.current) {
			return;
		}
		widgetId.current = api.render(widgetRef.current, {
			sitekey: TURNSTILE_SITE_KEY,
			action: LEAD_TURNSTILE_ACTION,
			theme: TURNSTILE_THEME,
			size: TURNSTILE_SIZE,
			callback: setToken,
			"expired-callback": clearToken,
			"error-callback": (): void => {
				clearToken();
				onUnavailable();
			},
		});
	};

	const reset = (): void => {
		clearToken();
		if (widgetId.current) {
			turnstileApi()?.reset(widgetId.current);
		}
	};

	return {
		enabled: S.isNotEmpty(TURNSTILE_SITE_KEY),
		token,
		widgetRef,
		render,
		reset,
	};
};
