import type { TPurchaseOption } from "@/lib/marketplace/constants";

export type TReadinessRow = {
	option: TPurchaseOption;
	purchasable: boolean;
	sentence: string | null;
};

export type TPublishGuard = {
	rows: TReadinessRow[];
	blocked: string | null;
};
