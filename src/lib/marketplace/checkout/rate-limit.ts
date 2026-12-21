import "server-only";
import { logger } from "@/lib/logger";
import {
	MARKETPLACE_LOG_EVENT,
	type TMarketplaceRateBucket,
} from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceRateLimited } from "../errors";
import {
	rateLimitBucket,
	reserveRateLimit,
	type TRateLimit,
} from "../repository/rate-limits";
import { marketplaceClientAddress } from "./request-guard";

const MS_PER_SECOND = 1000;

export const requireCheckoutRateLimit = async (
	db: TMarketplaceDatabase,
	request: Request,
	bucket: TMarketplaceRateBucket,
	limit: TRateLimit,
	now: number,
): Promise<void> => {
	const key = rateLimitBucket(bucket, marketplaceClientAddress(request));
	if (!(await reserveRateLimit(db, key, limit, now))) {
		logger.warn(MARKETPLACE_LOG_EVENT.RATE_LIMITED, { bucket });
		throw marketplaceRateLimited(Math.ceil(limit.WINDOW_MS / MS_PER_SECOND));
	}
};
