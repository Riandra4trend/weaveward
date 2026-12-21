import { useState } from "react";

export type TPasswordVisibility = {
	visible: boolean;
	toggle: () => void;
};

export const usePasswordVisibility = (): TPasswordVisibility => {
	const [visible, setVisible] = useState<boolean>(false);
	return {
		visible,
		toggle: (): void => setVisible((current: boolean): boolean => !current),
	};
};
