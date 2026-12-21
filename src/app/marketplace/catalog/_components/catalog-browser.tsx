"use client";

import Link from "next/link";
import type { FC, ReactElement, ReactNode } from "react";
import type { TCatalogState } from "@/lib/marketplace/storefront/catalog-query";
import type { TStorefrontCategory } from "@/lib/marketplace/storefront/types";
import { cn } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { CATALOG_DOM_ID } from "../_constants/catalog";
import { useCatalogBrowser } from "../_hooks/use-catalog-browser";
import styles from "../catalog.module.css";
import { CatalogToolbar } from "./catalog-toolbar";
import { FilterPanel } from "./filter-panel";
import { FilterSheet } from "./filter-sheet";

export type TCatalogBrowserProps = {
	state: TCatalogState;
	categories: readonly TStorefrontCategory[];
	clearHref: string;
	children: ReactNode;
};

const FORM_METHOD = "get";
const BROWSE = MARKETPLACE_MESSAGE.BROWSE;

export const CatalogBrowser: FC<TCatalogBrowserProps> = (
	props,
): ReactElement => {
	const browser = useCatalogBrowser(props.state);
	return (
		<>
			<form
				action={MARKETPLACE_PATH.CATALOG}
				method={FORM_METHOD}
				onSubmit={browser.submit}
				className={styles.browser}
			>
				<CatalogToolbar browser={browser} />
				<div className={styles.layout}>
					<aside
						className={styles.sidebar}
						aria-labelledby={CATALOG_DOM_ID.PANEL_DESKTOP}
					>
						<div className={styles.sidebarHead}>
							<h2 id={CATALOG_DOM_ID.PANEL_DESKTOP}>{BROWSE.FILTERS_TITLE}</h2>
							{browser.activeCount > 0 && (
								<Link href={props.clearHref} className={styles.clearLink}>
									{BROWSE.FILTERS_CLEAR}
								</Link>
							)}
						</div>
						<FilterPanel
							draft={browser.draft}
							categories={props.categories}
							idPrefix={CATALOG_DOM_ID.PANEL_DESKTOP}
							named
							onSelect={browser.commit}
							onStage={browser.stage}
							onApplyPrice={browser.applyDraft}
						/>
					</aside>
					<div
						className={cn(styles.results, browser.pending && styles.pending)}
						aria-busy={browser.pending}
					>
						{props.children}
					</div>
				</div>
			</form>
			<FilterSheet browser={browser} categories={props.categories} />
		</>
	);
};
