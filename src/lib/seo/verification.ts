import { D, S } from "@mobily/ts-belt";
import type { Metadata } from "next";

export type TVerification = NonNullable<Metadata["verification"]>;

export const BING_VERIFICATION_META = "msvalidate.01";

export const siteVerification = (
	google: string,
	bing: string,
): TVerification | undefined => {
	const googleToken = S.trim(google);
	const bingToken = S.trim(bing);
	const verification: TVerification = {
		...(S.isNotEmpty(googleToken) ? { google: googleToken } : {}),
		...(S.isNotEmpty(bingToken)
			? { other: { [BING_VERIFICATION_META]: bingToken } }
			: {}),
	};
	return D.isEmpty(verification) ? undefined : verification;
};
