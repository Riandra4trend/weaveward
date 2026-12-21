import type { TAdminOrderQuery } from "@/lib/marketplace/admin";

export const ORDER_PARAM = {
	STATUS: "status",
	SEARCH: "search",
	FROM: "from",
	TO: "to",
} as const;

export type TOrderFilterValues = {
	status: string;
	search: string;
	from: string;
	to: string;
};

export const orderFilterValues = (
	query: TAdminOrderQuery,
): TOrderFilterValues => ({
	status: query.status ?? "",
	search: query.search,
	from: query.from ?? "",
	to: query.to ?? "",
});
