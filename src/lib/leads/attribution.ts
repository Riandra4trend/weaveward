import { A, D, G, O, pipe, S } from "@mobily/ts-belt";
import { ROUTE } from "@/shared/routes";
import { LEAD_LIMIT, type TLeadUtm, UTM_KEYS } from "./contract";
import type { TLeadInput } from "./schema";

export type TLeadAttribution = {
	source: string;
	utm: TLeadUtm;
};

const sameOriginPath = (source: string, origin: string): string =>
	pipe(
		O.fromExecution((): URL => new URL(source, origin)),
		O.filter((url: URL): boolean => url.origin === origin),
		O.mapWithDefault(ROUTE.CONTACT, (url: URL): string =>
			S.slice(url.pathname, 0, LEAD_LIMIT.SOURCE_MAX),
		),
	);

const recognisedUtm = (utm: TLeadUtm): TLeadUtm =>
	pipe(
		UTM_KEYS,
		A.filter((key: string): boolean => G.isString(utm[key])),
		A.map((key: string): readonly [string, string] => [
			key,
			S.slice(utm[key], 0, LEAD_LIMIT.UTM_VALUE_MAX),
		]),
		D.fromPairs,
	);

export const cleanAttribution = (
	input: TLeadInput,
	origin: string,
): TLeadAttribution => ({
	source: sameOriginPath(input.source, origin),
	utm: recognisedUtm(input.utm),
});
