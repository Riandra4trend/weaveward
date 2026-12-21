import { match } from "ts-pattern";
import {
	PRODUCT_STATUS,
	type TProductStatus,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const statusHint = (status: TProductStatus): string =>
	match(status)
		.with(PRODUCT_STATUS.DRAFT, (): string => M.STATUS_HINT_DRAFT)
		.with(PRODUCT_STATUS.PUBLISHED, (): string => M.STATUS_HINT_PUBLISHED)
		.with(PRODUCT_STATUS.ARCHIVED, (): string => M.STATUS_HINT_ARCHIVED)
		.exhaustive();
