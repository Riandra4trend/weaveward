import { S } from "@mobily/ts-belt";
import { z } from "zod";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceInvalid } from "../errors";

const FILE_KEY_PATTERN = /^[a-z0-9][a-z0-9._-]*(\/[a-z0-9][a-z0-9._-]*)*$/;
const FILE_KEY_MAX = 512;
const PARENT_SEGMENT = "..";

export const FALLBACK_CONTENT_TYPE = "application/octet-stream";

export const fileKeySchema = z
	.string()
	.max(FILE_KEY_MAX)
	.regex(FILE_KEY_PATTERN)
	.refine((key: string): boolean => !S.includes(key, PARENT_SEGMENT));

export type TMarketplaceFileKey = z.infer<typeof fileKeySchema>;

export const requireFileKey = (key: string): TMarketplaceFileKey => {
	const parsed = fileKeySchema.safeParse(key);
	if (!parsed.success) {
		throw marketplaceInvalid(MARKETPLACE_MESSAGE.ERROR.INVALID_INPUT);
	}
	return parsed.data;
};
