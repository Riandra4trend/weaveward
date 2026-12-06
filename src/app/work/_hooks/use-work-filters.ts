import type { TServiceSlug } from "@/content/types";
import { WORK_SERVICE_PARAM } from "@/shared/routes";
import { A, S } from "@mobily/ts-belt";
import { type ReactNode, useEffect, useState } from "react";
import {
	FILTER_ALL,
	type TWorkFilter,
	WORK_FILTERS,
} from "../_constants/filters";

export type TWorkBrowserItem = {
	slug: string;
	services: readonly TServiceSlug[];
	card: ReactNode;
};

export type TWorkFilters = {
	service: string;
	filters: readonly TWorkFilter[];
	visible: readonly TWorkBrowserItem[];
	selectService: (value: string) => void;
	reset: () => void;
};

const FILTER_KEY_SEPARATOR = "|";

const matchesService = (item: TWorkBrowserItem, service: string): boolean =>
	service === FILTER_ALL ||
	A.some(item.services, (slug: TServiceSlug): boolean => slug === service);

const availableFilters = (
	items: readonly TWorkBrowserItem[],
): readonly TWorkFilter[] => {
	const available = A.flat(
		A.map(
			items,
			(item: TWorkBrowserItem): readonly TServiceSlug[] => item.services,
		),
	);
	return A.filter(
		WORK_FILTERS,
		(filter: TWorkFilter): boolean =>
			filter.value === FILTER_ALL ||
			A.some(available, (slug: TServiceSlug): boolean => slug === filter.value),
	);
};

const writeServiceParam = (service: string): void => {
	const url = new URL(window.location.href);
	if (service === FILTER_ALL) {
		url.searchParams.delete(WORK_SERVICE_PARAM);
	} else {
		url.searchParams.set(WORK_SERVICE_PARAM, service);
	}
	window.history.replaceState(window.history.state, "", url);
};

export const useWorkFilters = (
	items: readonly TWorkBrowserItem[],
): TWorkFilters => {
	const [service, setService] = useState<string>(FILTER_ALL);
	const filters = availableFilters(items);
	const offered = A.join(
		A.map(filters, (filter: TWorkFilter): string => filter.value),
		FILTER_KEY_SEPARATOR,
	);
	useEffect((): void => {
		const requested = new URLSearchParams(window.location.search).get(
			WORK_SERVICE_PARAM,
		);
		if (
			requested !== null &&
			A.includes(S.split(offered, FILTER_KEY_SEPARATOR), requested)
		) {
			setService(requested);
		}
	}, [offered]);
	const selectService = (value: string): void => {
		setService(value);
		writeServiceParam(value);
	};
	return {
		service,
		filters,
		visible: A.filter(items, (item: TWorkBrowserItem): boolean =>
			matchesService(item, service),
		),
		selectService,
		reset: (): void => selectService(FILTER_ALL),
	};
};
