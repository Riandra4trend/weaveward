"use client";

import type { FC, ReactElement } from "react";
import type { TStorefrontCategory } from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { CATALOG_DOM_ID } from "../_constants/catalog";
import type { TCatalogBrowser } from "../_hooks/use-catalog-browser";
import styles from "../catalog.module.css";
import { FilterPanel } from "./filter-panel";

export type TFilterSheetProps = {
	browser: TCatalogBrowser;
	categories: readonly TStorefrontCategory[];
};

const BROWSE = MARKETPLACE_MESSAGE.BROWSE;

export const FilterSheet: FC<TFilterSheetProps> = (props): ReactElement => {
	const browser = props.browser;
	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: the backdrop click is a pointer shortcut; keyboard users close the native modal dialog with Escape or the close button
		<dialog
			ref={browser.sheetRef}
			className={styles.sheet}
			aria-labelledby={CATALOG_DOM_ID.SHEET_TITLE}
			onClose={browser.resetDraft}
			onClick={browser.closeOnBackdrop}
		>
			<div className={styles.sheetInner}>
				<div className={styles.sheetHead}>
					<h2 id={CATALOG_DOM_ID.SHEET_TITLE}>{BROWSE.FILTERS_TITLE}</h2>
					<button
						type="button"
						className={styles.sheetClose}
						onClick={browser.closeSheet}
						aria-label={BROWSE.FILTERS_CLOSE}
					>
						<span aria-hidden="true" className={styles.closeIcon} />
					</button>
				</div>
				<div className={styles.sheetBody}>
					<FilterPanel
						draft={browser.draft}
						categories={props.categories}
						idPrefix={CATALOG_DOM_ID.PANEL_SHEET}
						named={false}
						onSelect={browser.stage}
						onStage={browser.stage}
					/>
				</div>
				<div className={styles.sheetFoot}>
					<button
						type="button"
						className="button button-secondary"
						onClick={browser.clearDraft}
					>
						{BROWSE.FILTERS_CLEAR}
					</button>
					<button
						type="button"
						className="button button-primary"
						onClick={browser.applySheet}
					>
						{BROWSE.FILTERS_APPLY}
					</button>
				</div>
			</div>
		</dialog>
	);
};
