import type { TServiceSlug } from "@/content/types";
import { A } from "@mobily/ts-belt";
import { type ReactNode, useState } from "react";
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

const matchesService = (item: TWorkBrowserItem, service: string): boolean =>
	service === FILTER_ALL ||
	A.some(item.services, (slug: TServiceSlug): boolean => slug === service);

export const useWorkFilters = (
	items: readonly TWorkBrowserItem[],
): TWorkFilters => {
	const [service, setService] = useState<string>(FILTER_ALL);
	const available = A.flat(
		A.map(
			items,
			(item: TWorkBrowserItem): readonly TServiceSlug[] => item.services,
		),
	);
	return {
		service,
		filters: A.filter(
			WORK_FILTERS,
			(filter: TWorkFilter): boolean =>
				filter.value === FILTER_ALL ||
				A.some(
					available,
					(slug: TServiceSlug): boolean => slug === filter.value,
				),
		),
		visible: A.filter(items, (item: TWorkBrowserItem): boolean =>
			matchesService(item, service),
		),
		selectService: setService,
		reset: (): void => setService(FILTER_ALL),
	};
};
