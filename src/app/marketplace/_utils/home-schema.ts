import { A, pipe } from "@mobily/ts-belt";
import type { TStorefrontCard } from "@/lib/marketplace/storefront/types";
import { itemListNode, type TListEntry } from "@/lib/seo/schema/collection";
import { SCHEMA_TYPE, type TSchemaNode } from "@/lib/seo/schema/constants";
import { faqPageNodes } from "@/lib/seo/schema/faq";
import { pageJsonLd } from "@/lib/seo/schema/web-page";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_PATH,
	marketplaceProductPath,
} from "@/shared/marketplace-routes";
import { HOME_FAQS } from "../_constants/home";

export const cardEntries = (
	cards: readonly TStorefrontCard[],
): readonly TListEntry[] =>
	pipe(
		cards,
		A.uniqBy((card: TStorefrontCard): string => card.slug),
		A.map(
			(card: TStorefrontCard): TListEntry => ({
				path: marketplaceProductPath(card.slug),
				name: card.name,
			}),
		),
	);

export const marketplaceHomeJsonLd = (
	cards: readonly TStorefrontCard[],
): TSchemaNode => {
	const entries = cardEntries(cards);
	return pageJsonLd(
		{
			type: SCHEMA_TYPE.COLLECTION_PAGE,
			path: MARKETPLACE_PATH.ROOT,
			name: MARKETPLACE_MESSAGE.HOME.META_TITLE,
			description: MARKETPLACE_MESSAGE.HOME.META_DESCRIPTION,
			breadcrumb: true,
			...(A.isNotEmpty(entries)
				? { mainEntity: itemListNode(MARKETPLACE_PATH.ROOT, entries) }
				: {}),
		},
		faqPageNodes(MARKETPLACE_PATH.ROOT, HOME_FAQS),
	);
};
