import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { ShotGrid } from "@/components/marketplace/shot-grid";
import type { TCatalogState } from "@/lib/marketplace/storefront/catalog-query";
import type { TStorefrontCatalog } from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { CATALOG_DOM_ID } from "../_constants/catalog";
import { activeChips } from "../_utils/active-filters";
import { emptyContent } from "../_utils/empty-state";
import styles from "../catalog.module.css";
import { ActiveFilters } from "./active-filters";
import { CatalogPagination } from "./catalog-pagination";

export type TCatalogResultsProps = {
	state: TCatalogState;
	catalog: TStorefrontCatalog;
	clearHref: string;
};

const BROWSE = MARKETPLACE_MESSAGE.BROWSE;
const PRELOAD_COUNT = 3;

export const CatalogResults: FC<TCatalogResultsProps> = (
	props,
): ReactElement => {
	const chips = activeChips(props.state, props.catalog.categories);
	const empty = emptyContent(props.state, props.catalog.total, props.clearHref);
	return (
		<section
			id={CATALOG_DOM_ID.RESULTS}
			aria-labelledby={CATALOG_DOM_ID.RESULTS_HEADING}
		>
			<div className={styles.resultsHead}>
				<h2 id={CATALOG_DOM_ID.RESULTS_HEADING} className={styles.resultCount}>
					{BROWSE.RESULT_COUNT(props.catalog.total)}
				</h2>
				{A.isNotEmpty(chips) && (
					<ActiveFilters chips={chips} clearHref={props.clearHref} />
				)}
			</div>
			{A.isEmpty(props.catalog.items) ? (
				<div className={styles.empty}>
					<h3>{empty.title}</h3>
					{empty.body !== null && <p>{empty.body}</p>}
					<Link href={empty.href} className="button button-primary">
						{empty.actionLabel}
					</Link>
				</div>
			) : (
				<>
					<ShotGrid
						cards={props.catalog.items}
						headingLevel={3}
						label={BROWSE.RESULTS_LABEL}
						wide
						preloadCount={PRELOAD_COUNT}
					/>
					{props.catalog.pageCount > 1 && (
						<CatalogPagination
							state={props.state}
							page={props.catalog.page}
							pageCount={props.catalog.pageCount}
						/>
					)}
				</>
			)}
		</section>
	);
};
