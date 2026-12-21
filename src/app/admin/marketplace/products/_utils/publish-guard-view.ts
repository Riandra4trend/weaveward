import "server-only";
import { A } from "@mobily/ts-belt";
import {
	publishBlockExplanation,
	readinessSentence,
	type TAdminProductDetail,
	type TOptionReadiness,
} from "@/lib/marketplace/admin";
import type { TPublishGuard, TReadinessRow } from "./readiness";

export const publishGuardView = (
	detail: TAdminProductDetail,
): TPublishGuard => ({
	rows: [
		...A.map(
			detail.readiness,
			(readiness: TOptionReadiness): TReadinessRow => ({
				option: readiness.option,
				purchasable: readiness.purchasable,
				sentence: readiness.purchasable ? null : readinessSentence(readiness),
			}),
		),
	],
	blocked: detail.publishable
		? null
		: publishBlockExplanation(detail.readiness),
});
