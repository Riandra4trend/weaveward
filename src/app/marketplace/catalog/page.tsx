import type { Metadata } from "next";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Eyebrow } from "@/components/eyebrow";
import { JsonLd } from "@/components/json-ld";
import {
	catalogHref,
	catalogStateFromSearchParams,
	DEFAULT_CATALOG_STATE,
	isFilteredCatalog,
	type TCatalogSearchParams,
} from "@/lib/marketplace/storefront/catalog-query";
import { loadStorefrontCatalog } from "@/lib/marketplace/storefront/loaders";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { CatalogBrowser } from "./_components/catalog-browser";
import { CatalogResults } from "./_components/catalog-results";
import { CATALOG_DOM_ID } from "./_constants/catalog";
import { catalogJsonLd, catalogMetadata } from "./_utils/catalog-seo";
import styles from "./catalog.module.css";

type TCatalogPageProps = {
	searchParams: Promise<TCatalogSearchParams>;
};

const BROWSE = MARKETPLACE_MESSAGE.BROWSE;
const HOME = MARKETPLACE_MESSAGE.HOME;

export const generateMetadata = async (
	props: TCatalogPageProps,
): Promise<Metadata> =>
	catalogMetadata(
		isFilteredCatalog(catalogStateFromSearchParams(await props.searchParams)),
	);

const CatalogPage: FC<TCatalogPageProps> = async (
	props,
): Promise<ReactElement> => {
	await connection();
	const state = catalogStateFromSearchParams(await props.searchParams);
	const catalog = await loadStorefrontCatalog(state);
	const clearHref = catalogHref(
		{ ...DEFAULT_CATALOG_STATE, sort: state.sort },
		{},
	);
	return (
		<>
			<JsonLd data={catalogJsonLd(catalog.items)} />
			<section className={styles.hero} aria-labelledby={CATALOG_DOM_ID.TITLE}>
				<div className="container">
					<Breadcrumbs
						items={[
							{ label: HOME.BREADCRUMB, href: MARKETPLACE_PATH.ROOT },
							{ label: BROWSE.BREADCRUMB },
						]}
						path={MARKETPLACE_PATH.CATALOG}
					/>
					<Eyebrow>{BROWSE.EYEBROW}</Eyebrow>
					<h1 id={CATALOG_DOM_ID.TITLE}>{BROWSE.TITLE}</h1>
					<p className={styles.lead}>{BROWSE.LEAD}</p>
				</div>
			</section>
			<div className={`container ${styles.body}`}>
				<CatalogBrowser
					key={catalogHref(state, { page: state.page })}
					state={state}
					categories={catalog.categories}
					clearHref={clearHref}
				>
					<CatalogResults
						state={state}
						catalog={catalog}
						clearHref={clearHref}
					/>
				</CatalogBrowser>
			</div>
		</>
	);
};

export default CatalogPage;
