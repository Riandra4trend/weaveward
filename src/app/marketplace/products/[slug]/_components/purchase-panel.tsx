"use client";

import type { FC, ReactElement, RefObject } from "react";
import { PURCHASE_ANCHOR } from "@/components/marketplace/dom-anchor";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PRODUCT_DOM_ID } from "../_constants/product";
import type { TPurchaseState } from "../_hooks/use-purchase";
import { LicensePicker } from "./license-picker";
import { OptionPicker } from "./option-picker";
import styles from "./purchase.module.css";
import { PurchaseSummary } from "./purchase-summary";

export type TPurchasePanelProps = {
	purchase: TPurchaseState;
	panelRef: RefObject<HTMLElement | null>;
};

export const PurchasePanel: FC<TPurchasePanelProps> = (props): ReactElement => (
	<section
		ref={props.panelRef}
		id={PURCHASE_ANCHOR}
		className={styles.panel}
		aria-labelledby={PRODUCT_DOM_ID.PURCHASE_TITLE}
	>
		<h2 id={PRODUCT_DOM_ID.PURCHASE_TITLE} className={styles.panelTitle}>
			{MARKETPLACE_MESSAGE.PRODUCT.PURCHASE_TITLE}
		</h2>
		<OptionPicker purchase={props.purchase} />
		<LicensePicker purchase={props.purchase} />
		<PurchaseSummary purchase={props.purchase} />
	</section>
);
