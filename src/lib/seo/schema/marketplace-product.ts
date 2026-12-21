import { A, O, S } from "@mobily/ts-belt";
import { absoluteUrl } from "@/content/site";
import {
	BASIS_POINTS,
	LICENSE_TIER,
} from "@/lib/marketplace/constants/product";
import { licensedPrice } from "@/lib/marketplace/pricing";
import type {
	TStorefrontLicense,
	TStorefrontOption,
	TStorefrontProduct,
} from "@/lib/marketplace/storefront/types";
import { truncate } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceProductPath } from "@/shared/marketplace-routes";
import {
	SCHEMA_FRAGMENT,
	SCHEMA_ITEM_AVAILABILITY,
	SCHEMA_PRICE_CURRENCY,
	SCHEMA_TYPE,
	type TSchemaNode,
} from "./constants";
import { organizationId, reference, schemaId, webPageId } from "./ids";
import { pageJsonLd } from "./web-page";

export type TMarketplaceProductSummary = Pick<
	TStorefrontProduct,
	"tagline" | "description"
>;

const DESCRIPTION_MAX = 160;
const SECURE_ORIGIN = "https://";
const VECTOR_EXTENSION = ".svg";
const OFFER_TIER = LICENSE_TIER.PERSONAL;

export const marketplaceProductDescription = (
	product: TMarketplaceProductSummary,
): string =>
	S.isEmpty(S.trim(product.tagline))
		? truncate(S.trim(product.description), DESCRIPTION_MAX)
		: product.tagline;

export const marketplaceShareImage = (
	product: Pick<TStorefrontProduct, "thumbnail">,
): string | null =>
	product.thumbnail !== null &&
	!S.endsWith(S.toLowerCase(product.thumbnail), VECTOR_EXTENSION)
		? product.thumbnail
		: null;

const offerMultiplier = (licenses: readonly TStorefrontLicense[]): number =>
	O.getWithDefault(
		O.map(
			A.find(
				licenses,
				(license: TStorefrontLicense): boolean => license.tier === OFFER_TIER,
			),
			(license: TStorefrontLicense): number => license.multiplierBp,
		),
		BASIS_POINTS,
	);

export const marketplaceProductOffers = (
	product: Pick<TStorefrontProduct, "slug" | "options">,
	licenses: readonly TStorefrontLicense[],
): readonly TSchemaNode[] => {
	const multiplier = offerMultiplier(licenses);
	const url = absoluteUrl(marketplaceProductPath(product.slug));
	return A.filterMap(
		product.options,
		(option: TStorefrontOption): O.Option<TSchemaNode> =>
			option.purchasable && option.basePriceIdr !== null
				? O.Some({
						"@type": SCHEMA_TYPE.OFFER,
						name: MARKETPLACE_MESSAGE.PRODUCT.OPTION_NAME[option.option],
						price: licensedPrice(option.basePriceIdr, multiplier),
						priceCurrency: SCHEMA_PRICE_CURRENCY.IDR,
						availability: SCHEMA_ITEM_AVAILABILITY.IN_STOCK,
						url,
						seller: reference(organizationId()),
					})
				: O.None,
	);
};

const productNode = (
	product: TStorefrontProduct,
	licenses: readonly TStorefrontLicense[],
	path: string,
): TSchemaNode => {
	const image = marketplaceShareImage(product);
	const offers = marketplaceProductOffers(product, licenses);
	return {
		"@type": SCHEMA_TYPE.PRODUCT,
		"@id": schemaId(path, SCHEMA_FRAGMENT.PRODUCT),
		name: product.name,
		description: marketplaceProductDescription(product),
		url: absoluteUrl(path),
		mainEntityOfPage: reference(webPageId(path)),
		brand: reference(organizationId()),
		...(image === null
			? {}
			: {
					image: S.startsWith(image, SECURE_ORIGIN)
						? image
						: absoluteUrl(image),
				}),
		...(product.categoryName === null
			? {}
			: { category: product.categoryName }),
		...(A.isEmpty(offers) ? {} : { offers }),
	};
};

export const marketplaceProductJsonLd = (
	product: TStorefrontProduct,
	licenses: readonly TStorefrontLicense[],
): TSchemaNode => {
	const path = marketplaceProductPath(product.slug);
	return pageJsonLd(
		{
			type: SCHEMA_TYPE.WEB_PAGE,
			path,
			name: product.name,
			description: marketplaceProductDescription(product),
			breadcrumb: true,
			mainEntity: reference(schemaId(path, SCHEMA_FRAGMENT.PRODUCT)),
		},
		[productNode(product, licenses, path)],
	);
};
