import { A, D, G, pipe } from "@mobily/ts-belt";

export type TSearchParamsRecord = Record<string, string | string[] | undefined>;

export type TPageSearchParams = Promise<TSearchParamsRecord>;

export const PAGE_PARAM = "page";

export const firstParams = (
	record: TSearchParamsRecord,
): Record<string, string> =>
	pipe(
		D.toPairs(record),
		A.filterMap(([key, value]): readonly [string, string] | undefined => {
			const first = G.isArray(value) ? A.head(value) : value;
			return G.isNullable(first) ? undefined : [key, first];
		}),
		D.fromPairs,
	);

export const hrefWith = (
	base: string,
	params: Record<string, string>,
	overrides: Record<string, string>,
): string => {
	const query = new URLSearchParams(
		pipe(
			D.toPairs({ ...params, ...overrides }),
			A.filter(([, value]): boolean => value !== ""),
			A.map(([key, value]): [string, string] => [key, value]),
		) as [string, string][],
	).toString();
	return query ? `${base}?${query}` : base;
};
