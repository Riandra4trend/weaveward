import { A } from "@mobily/ts-belt";
import { logger } from "@/lib/logger";
import {
	MARKETPLACE_LOG_EVENT,
	type TMarketplaceRateBucket,
} from "../constants";
import { sha256Hex } from "../crypto";
import type { TMarketplaceDatabase } from "../database/types";
import { marketplaceRateLimited } from "../errors";
import {
	rateLimitBucket,
	reserveRateLimit,
	type TRateLimit,
} from "../repository/rate-limits";

export const RATE_SUBJECT = {
	ADDRESS: "ip",
	EMAIL: "email",
} as const;

export type TRateSubject = (typeof RATE_SUBJECT)[keyof typeof RATE_SUBJECT];

export type TRateKey = {
	subject: TRateSubject;
	value: string;
};

const SUBJECT_SEPARATOR = ":";
const MS_PER_SECOND = 1000;

export const rateKey = async (
	subject: TRateSubject,
	value: string,
): Promise<string> =>
	`${subject}${SUBJECT_SEPARATOR}${await sha256Hex(`${subject}${SUBJECT_SEPARATOR}${value}`)}`;

export const reserveAuthAttempt = async (
	db: TMarketplaceDatabase,
	bucket: TMarketplaceRateBucket,
	limit: TRateLimit,
	keys: readonly TRateKey[],
	now: number,
): Promise<void> => {
	const reserved: boolean[] = [];
	for (const key of keys) {
		reserved.push(
			await reserveRateLimit(
				db,
				rateLimitBucket(bucket, await rateKey(key.subject, key.value)),
				limit,
				now,
			),
		);
	}
	if (A.every(reserved, (value: boolean): boolean => value)) {
		return;
	}
	logger.warn(MARKETPLACE_LOG_EVENT.RATE_LIMITED, { bucket });
	throw marketplaceRateLimited(Math.ceil(limit.WINDOW_MS / MS_PER_SECOND));
};
