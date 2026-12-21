"use client";

import { useSyncExternalStore } from "react";

const subscribeNothing = (): (() => void) => (): void => {};

export const useHydrated = (): boolean =>
	useSyncExternalStore(
		subscribeNothing,
		(): boolean => true,
		(): boolean => false,
	);
