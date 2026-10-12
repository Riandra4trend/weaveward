import { useEffect } from "react";
import { BEFORE_UNLOAD_EVENT } from "../_constants/request";

const warnBeforeUnload = (event: BeforeUnloadEvent): void => {
	event.preventDefault();
};

export const useUnsavedWarning = (dirty: boolean): void => {
	useEffect((): (() => void) | undefined => {
		if (!dirty) {
			return undefined;
		}
		window.addEventListener(BEFORE_UNLOAD_EVENT, warnBeforeUnload);
		return (): void =>
			window.removeEventListener(BEFORE_UNLOAD_EVENT, warnBeforeUnload);
	}, [dirty]);
};
