import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import { sharedOpenGraph } from "@/content/metadata";
import type { TStorefrontCard } from "@/lib/marketplace/storefront/types";
import { canonicalAlternates } from "@/lib/seo/alternates";
import {
	collectionPageJsonLd,
	type TListEntry,
} from "@/lib/seo/schema/collection";
import type { TSchemaNode } from "@/lib/seo/schema/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_PATH,
	marketplaceProductPath,
} from "@/shared/marketplace-routes";

const BROWSE = MARKETPLACE_MESSAGE.BROWSE;
const OPEN_GRAPH_TYPE = "website";

export const catalogMetadata = (filtered: boolean): Metadata => ({
	title: filtered ? BROWSE.META_TITLE_FILTERED : BROWSE.META_TITLE,
	description: BROWSE.META_DESCRIPTION,
	alternates: canonicalAlternates(MARKETPLACE_PATH.CATALOG),
	...(filtered ? { robots: { index: false, follow: true } } : {}),
	openGraph: {
		type: OPEN_GRAPH_TYPE,
		...sharedOpenGraph,
		title: BROWSE.META_TITLE,
		description: BROWSE.META_DESCRIPTION,
		url: MARKETPLACE_PATH.CATALOG,
	},
});

export const catalogJsonLd = (cards: readonly TStorefrontCard[]): TSchemaNode =>
	collectionPageJsonLd({
		path: MARKETPLACE_PATH.CATALOG,
		name: BROWSE.META_TITLE,
		description: BROWSE.META_DESCRIPTION,
		entries: A.map(
			cards,
			(card: TStorefrontCard): TListEntry => ({
				path: marketplaceProductPath(card.slug),
				name: card.name,
			}),
		),
	});
