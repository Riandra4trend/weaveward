import type { Metadata } from "next";
import { sharedOpenGraph } from "@/content/metadata";
import type { TStorefrontProduct } from "@/lib/marketplace/storefront/types";
import { canonicalAlternates } from "@/lib/seo/alternates";
import {
	marketplaceProductDescription,
	marketplaceShareImage,
} from "@/lib/seo/schema/marketplace-product";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceProductPath } from "@/shared/marketplace-routes";

const OPEN_GRAPH_TYPE = "website";

export const productMetadata = (product: TStorefrontProduct): Metadata => {
	const path = marketplaceProductPath(product.slug);
	const description = marketplaceProductDescription(product);
	const image = marketplaceShareImage(product);
	return {
		title: product.name,
		description,
		alternates: canonicalAlternates(path),
		openGraph: {
			type: OPEN_GRAPH_TYPE,
			...sharedOpenGraph,
			title: product.name,
			description,
			url: path,
			...(image === null
				? {}
				: {
						images: [
							{
								url: image,
								alt: MARKETPLACE_MESSAGE.PRODUCT.SHOT_COVER_ALT(product.name),
							},
						],
					}),
		},
	};
};
