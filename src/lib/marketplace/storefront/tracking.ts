import "server-only";
import { after } from "next/server";
import { logger, serializeError } from "@/lib/logger";
import { marketplaceDatabase } from "../database";
import {
	incrementProductPopularity,
	listPublishedProductSlugs,
	type TProductSlugEntry,
} from "../repository/products";
import { loadPublishedListing } from "./loaders";

export const STOREFRONT_LOG_EVENT = {
	VIEW_NOT_RECORDED: "marketplace.storefront_view_not_recorded",
	SITEMAP_UNAVAILABLE: "marketplace.storefront_sitemap_unavailable",
} as const;

const VIEW_WEIGHT = 1;

export const scheduleProductView = (slug: string): void => {
	after(async (): Promise<void> => {
		try {
			const listing = await loadPublishedListing(slug);
			if (listing) {
				await incrementProductPopularity(
					await marketplaceDatabase(),
					listing.id,
					VIEW_WEIGHT,
				);
			}
		} catch (error) {
			logger.warn(STOREFRONT_LOG_EVENT.VIEW_NOT_RECORDED, {
				slug,
				error: serializeError(error),
			});
		}
	});
};

export const storefrontSitemapProducts = async (): Promise<
	readonly TProductSlugEntry[]
> => {
	try {
		return await listPublishedProductSlugs(await marketplaceDatabase());
	} catch (error) {
		logger.warn(STOREFRONT_LOG_EVENT.SITEMAP_UNAVAILABLE, {
			error: serializeError(error),
		});
		return [];
	}
};
