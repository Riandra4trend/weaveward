import { A, S } from "@mobily/ts-belt";

const LICENSE_PREFIX = "WW";
const GROUP_SIZE = 4;
const GROUP_SEPARATOR = "-";
const NON_ALPHANUMERIC = /[^a-z0-9]/gi;

export const formatLicenseKey = (entitlementId: string): string => {
	const compact = S.toUpperCase(
		S.replaceByRe(entitlementId, NON_ALPHANUMERIC, ""),
	);
	const groups = A.makeWithIndex(
		Math.ceil(S.length(compact) / GROUP_SIZE),
		(index: number): string =>
			S.slice(compact, index * GROUP_SIZE, (index + 1) * GROUP_SIZE),
	);
	return A.join([LICENSE_PREFIX, ...groups], GROUP_SEPARATOR);
};
