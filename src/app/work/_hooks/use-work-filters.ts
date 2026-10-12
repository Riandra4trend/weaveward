import type { TCaseStudyStatus, TServiceSlug } from "@/content/types";
import { A } from "@mobily/ts-belt";
import { type ChangeEvent, type ReactNode, useState } from "react";
import {
	FILTER_ALL,
	type TWorkFilter,
	WORK_FILTERS,
} from "../_constants/filters";

export type TWorkBrowserItem = {
	slug: string;
	services: readonly TServiceSlug[];
	status: TCaseStudyStatus;
	card: ReactNode;
};

export type TWorkFilters = {
	service: string;
	status: string;
	filters: readonly TWorkFilter[];
	statuses: readonly TCaseStudyStatus[];
	visible: readonly TWorkBrowserItem[];
	selectService: (value: string) => void;
	selectStatus: (event: ChangeEvent<HTMLSelectElement>) => void;
	reset: () => void;
};

const matchesService = (item: TWorkBrowserItem, service: string): boolean =>
	service === FILTER_ALL ||
	A.some(item.services, (slug: TServiceSlug): boolean => slug === service);

const matchesStatus = (item: TWorkBrowserItem, status: string): boolean =>
	status === FILTER_ALL || item.status === status;

export const useWorkFilters = (
	items: readonly TWorkBrowserItem[],
): TWorkFilters => {
	const [service, setService] = useState<string>(FILTER_ALL);
	const [status, setStatus] = useState<string>(FILTER_ALL);
	const available = A.flat(
		A.map(
			items,
			(item: TWorkBrowserItem): readonly TServiceSlug[] => item.services,
		),
	);
	return {
		service,
		status,
		filters: A.filter(
			WORK_FILTERS,
			(filter: TWorkFilter): boolean =>
				filter.value === FILTER_ALL ||
				A.some(
					available,
					(slug: TServiceSlug): boolean => slug === filter.value,
				),
		),
		statuses: A.uniq(
			A.map(items, (item: TWorkBrowserItem): TCaseStudyStatus => item.status),
		),
		visible: A.filter(
			items,
			(item: TWorkBrowserItem): boolean =>
				matchesService(item, service) && matchesStatus(item, status),
		),
		selectService: setService,
		selectStatus: (event: ChangeEvent<HTMLSelectElement>): void =>
			setStatus(event.target.value),
		reset: (): void => {
			setService(FILTER_ALL);
			setStatus(FILTER_ALL);
		},
	};
};
