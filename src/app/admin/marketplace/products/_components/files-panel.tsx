"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TMarketplaceProduct } from "@/lib/marketplace";
import styles from "../../marketplace-admin.module.css";
import {
	type TAssetCardControl,
	useFilesPanel,
} from "../_hooks/use-files-panel";
import { MEDIA_MESSAGE } from "../_utils/media-constants";
import { MediaAssetCard } from "./media-asset-card";
import local from "./media-panels.module.css";

type TFilesPanelProps = {
	product: TMarketplaceProduct;
};

export const FilesPanel: FC<TFilesPanelProps> = (props): ReactElement => {
	const panel = useFilesPanel(props.product);
	return (
		<section className={styles.panel} aria-labelledby={panel.headingId}>
			<h2 id={panel.headingId} className={styles.panelTitle}>
				{MEDIA_MESSAGE.FILES_TITLE}
			</h2>
			<p className={styles.panelLead}>{MEDIA_MESSAGE.FILES_LEAD}</p>
			<div className={styles.stack}>
				<div className={local.files}>
					{A.map(
						panel.cards,
						(card: TAssetCardControl): ReactElement => (
							<MediaAssetCard key={card.model.kind} card={card} />
						),
					)}
				</div>
				<div className={styles.notice}>
					<p>{panel.deliveryNote}</p>
					<p>{MEDIA_MESSAGE.PURCHASABLE_NOTE}</p>
				</div>
			</div>
		</section>
	);
};
