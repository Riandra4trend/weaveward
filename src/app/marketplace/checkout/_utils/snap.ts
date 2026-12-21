import type { TSnapClientConfig } from "@/lib/marketplace/payments/config";

type TSnapCallbacks = {
	onSuccess: () => void;
	onPending: () => void;
	onError: () => void;
	onClose: () => void;
};

type TSnap = {
	pay: (token: string, callbacks: TSnapCallbacks) => void;
};

type TSnapWindow = Window & { snap?: TSnap };

const SNAP_SCRIPT = {
	ID: "midtrans-snap",
	CLIENT_KEY_ATTRIBUTE: "data-client-key",
	TAG: "script",
} as const;

let snapLoading: Promise<TSnap> | null = null;

const currentSnap = (): TSnap | undefined => (window as TSnapWindow).snap;

const injectSnap = (config: TSnapClientConfig): Promise<TSnap> => {
	const { promise, resolve, reject } = Promise.withResolvers<TSnap>();
	const script = document.createElement(SNAP_SCRIPT.TAG);
	script.id = SNAP_SCRIPT.ID;
	script.src = config.scriptUrl;
	script.async = true;
	script.setAttribute(SNAP_SCRIPT.CLIENT_KEY_ATTRIBUTE, config.clientKey);
	script.onload = (): void => {
		const snap = currentSnap();
		if (snap) {
			resolve(snap);
			return;
		}
		reject(new Error(SNAP_SCRIPT.ID));
	};
	script.onerror = (): void => {
		script.remove();
		reject(new Error(SNAP_SCRIPT.ID));
	};
	document.head.append(script);
	return promise;
};

export const loadSnap = (config: TSnapClientConfig): Promise<TSnap> => {
	const existing = currentSnap();
	if (existing) {
		return Promise.resolve(existing);
	}
	snapLoading ??= injectSnap(config).catch((error: unknown): never => {
		snapLoading = null;
		throw error;
	});
	return snapLoading;
};

export const openSnap = async (
	config: TSnapClientConfig,
	token: string,
	onFinish: () => void,
): Promise<void> => {
	const snap = await loadSnap(config);
	snap.pay(token, {
		onSuccess: onFinish,
		onPending: onFinish,
		onError: onFinish,
		onClose: onFinish,
	});
};
