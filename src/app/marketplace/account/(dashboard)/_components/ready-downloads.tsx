import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TAccountPurchase } from "@/lib/marketplace/account/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_ACCOUNT_SECTION,
	marketplaceAccountPath,
} from "@/shared/marketplace-routes";
import { ACCOUNT_DOM_ID } from "../../_constants/account-dom";
import {
	ENTITLEMENT_KIND_LABEL,
	formatFileSize,
} from "../../_utils/account-labels";
import styles from "../sections.module.css";
import { DownloadButton } from "./download-button";

export type TReadyDownloadsProps = {
	purchases: readonly TAccountPurchase[];
};

const ACCOUNT = MARKETPLACE_MESSAGE.ACCOUNT;

export const ReadyDownloads: FC<TReadyDownloadsProps> = (
	props,
): ReactElement => (
	<section
		className={styles.panel}
		aria-labelledby={ACCOUNT_DOM_ID.READY_DOWNLOADS}
	>
		<div className={styles.panelHeader}>
			<h2 id={ACCOUNT_DOM_ID.READY_DOWNLOADS} className={styles.panelTitle}>
				{ACCOUNT.OVERVIEW_READY}
			</h2>
			<Link
				href={marketplaceAccountPath(MARKETPLACE_ACCOUNT_SECTION.PURCHASES)}
				className={styles.panelLink}
			>
				{ACCOUNT.OVERVIEW_ALL_PURCHASES}
			</Link>
		</div>
		{A.isEmpty(props.purchases) ? (
			<p className={styles.sectionEmpty}>{ACCOUNT.OVERVIEW_READY_EMPTY}</p>
		) : (
			<ul className={styles.readyList}>
				{A.map(
					props.purchases,
					(purchase: TAccountPurchase): ReactElement => (
						<li key={purchase.entitlementId} className={styles.readyItem}>
							<div className={styles.readyText}>
								<span className={styles.readyName}>{purchase.productName}</span>
								<span className={styles.readyMeta}>
									{ENTITLEMENT_KIND_LABEL[purchase.kind]}
									<span aria-hidden="true" className={styles.dot} />
									{formatFileSize(purchase.fileSize)}
								</span>
							</div>
							<DownloadButton
								entitlementId={purchase.entitlementId}
								productName={purchase.productName}
								kindLabel={ENTITLEMENT_KIND_LABEL[purchase.kind]}
								ready
							/>
						</li>
					),
				)}
			</ul>
		)}
	</section>
);
