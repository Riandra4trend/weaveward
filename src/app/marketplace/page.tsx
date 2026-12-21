import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { JsonLd } from "@/components/json-ld";
import { sharedOpenGraph } from "@/content/metadata";
import { CATALOG_SORT } from "@/lib/marketplace/constants/catalog";
import { loadStorefrontHome } from "@/lib/marketplace/storefront/loaders";
import { canonicalAlternates } from "@/lib/seo/alternates";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_PATH,
	marketplaceCatalogPath,
} from "@/shared/marketplace-routes";
import { HomeCategories } from "./_components/home-categories";
import { HomeEmpty } from "./_components/home-empty";
import { HomeFaq } from "./_components/home-faq";
import { HomeHero } from "./_components/home-hero";
import { HomeLicense } from "./_components/home-license";
import { HomeRow } from "./_components/home-row";
import { HomeSteps } from "./_components/home-steps";
import { HOME_DOM_ID } from "./_constants/home";
import { marketplaceHomeJsonLd } from "./_utils/home-schema";

const HOME = MARKETPLACE_MESSAGE.HOME;
const OPEN_GRAPH_TYPE = "website";

export const metadata: Metadata = {
	title: HOME.META_TITLE,
	description: HOME.META_DESCRIPTION,
	alternates: canonicalAlternates(MARKETPLACE_PATH.ROOT),
	openGraph: {
		type: OPEN_GRAPH_TYPE,
		...sharedOpenGraph,
		title: HOME.META_TITLE,
		description: HOME.META_DESCRIPTION,
		url: MARKETPLACE_PATH.ROOT,
	},
};

const MarketplaceHomePage: FC = async (): Promise<ReactElement> => {
	await connection();
	const home = await loadStorefrontHome();
	const hasProducts = home.total > 0;
	return (
		<>
			<JsonLd
				data={marketplaceHomeJsonLd([...home.featured, ...home.recent])}
			/>
			<HomeHero total={home.total} priceFloorIdr={home.priceFloorIdr} />
			{hasProducts ? (
				<>
					{A.isNotEmpty(home.featured) && (
						<HomeRow
							id={HOME_DOM_ID.FEATURED}
							eyebrow={HOME.FEATURED_EYEBROW}
							title={HOME.FEATURED_TITLE}
							cards={home.featured}
							href={marketplaceCatalogPath({})}
							preloadCount={2}
						/>
					)}
					{A.isNotEmpty(home.categories) && (
						<HomeCategories categories={home.categories} />
					)}
					<HomeRow
						id={HOME_DOM_ID.POPULAR}
						eyebrow={HOME.POPULAR_EYEBROW}
						title={HOME.POPULAR_TITLE}
						cards={home.popular}
						href={marketplaceCatalogPath({ sort: CATALOG_SORT.POPULAR })}
						soft
					/>
					<HomeRow
						id={HOME_DOM_ID.RECENT}
						eyebrow={HOME.RECENT_EYEBROW}
						title={HOME.RECENT_TITLE}
						cards={home.recent}
						href={marketplaceCatalogPath({ sort: CATALOG_SORT.NEWEST })}
					/>
				</>
			) : (
				<HomeEmpty />
			)}
			<HomeSteps />
			<HomeLicense />
			<HomeFaq />
		</>
	);
};

export default MarketplaceHomePage;
