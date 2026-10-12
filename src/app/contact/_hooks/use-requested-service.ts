import { A } from "@mobily/ts-belt";
import { type RefObject, useEffect, useRef } from "react";
import type { TSelectOption } from "../_constants/form-fields";
import { SERVICE_QUERY_KEY } from "../_constants/links";

export const useRequestedService = (
	options: readonly TSelectOption[],
): RefObject<HTMLSelectElement | null> => {
	const selectRef = useRef<HTMLSelectElement>(null);

	useEffect((): void => {
		const requested = new URLSearchParams(window.location.search).get(
			SERVICE_QUERY_KEY,
		);
		const known = A.some(
			options,
			(option: TSelectOption): boolean => option.value === requested,
		);
		if (selectRef.current && requested !== null && known) {
			selectRef.current.value = requested;
		}
	}, []);

	return selectRef;
};
