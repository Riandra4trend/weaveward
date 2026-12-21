import { logger } from "@/lib/logger";
import { MARKETPLACE_LOG_EVENT } from "../constants";
import type { TMarketplaceDatabase } from "../database/types";
import { sendProductUpdateEmails } from "../fulfilment";
import { requireProduct } from "../repository/products";
import { createRelease } from "../repository/releases";
import type { TAdminReleaseInput, TAdminReleaseResult } from "./product-schema";

export const publishProductRelease = async (
	db: TMarketplaceDatabase,
	productId: string,
	input: TAdminReleaseInput,
	now: number,
): Promise<TAdminReleaseResult> => {
	const product = await requireProduct(db, productId);
	const release = await createRelease(
		db,
		{
			productId: product.id,
			version: input.version,
			notes: input.notes,
			releasedAt: now,
		},
		now,
	);
	const notified = input.notifyBuyers
		? await sendProductUpdateEmails(db, release, now)
		: 0;
	logger.info(MARKETPLACE_LOG_EVENT.PRODUCT_SAVED, {
		productId: product.id,
		release: release.version,
		notified,
	});
	return { release, notified };
};
