export type TTurnstileOptions = {
	sitekey: string;
	action: string;
	theme: string;
	size: string;
	callback: (token: string) => void;
	"expired-callback": () => void;
	"error-callback": () => void;
};

export type TTurnstileApi = {
	render: (element: HTMLElement, options: TTurnstileOptions) => string;
	reset: (widgetId?: string) => void;
};

type TTurnstileWindow = Window & {
	turnstile?: TTurnstileApi;
};

export const turnstileApi = (): TTurnstileApi | undefined =>
	(window as TTurnstileWindow).turnstile;
