import Image from "next/image";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TAccountPurchase } from "@/lib/marketplace/account/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { EXTERNAL_REL, EXTERNAL_TARGET } from "@/shared/external-link";
import { marketplaceProductPath } from "@/shared/marketplace-routes";
import sharedStyles from "../../account.module.css";
import { StatusBadge } from "../../_components/status-badge";
import {
	ENTITLEMENT_KIND_LABEL,
	ENTITLEMENT_STATUS_COPY,
	formatFileSize,
} from "../../_utils/account-labels";
import { PURCHASE_STATE, purchaseState } from "../_utils/purchase-state";
import styles from "../sections.module.css";
import { DownloadButton } from "./download-button";

export type TPurchaseCardProps = {
	purchase: TAccountPurchase;
};

const LIBRARY = MARKETPLACE_MESSAGE.ACCOUNT_LIBRARY;
const THUMB_WIDTH = 640;
const THUMB_HEIGHT = 480;
const THUMB_SIZES = "(max-width: 800px) 100vw, (max-width: 1050px) 50vw, 420px";
const LAZY = "lazy";

export const PurchaseCard: FC<TPurchaseCardProps> = (props): ReactElement => {
	const purchase = props.purchase;
	const state = purchaseState(purchase);
	const kindLabel = ENTITLEMENT_KIND_LABEL[purchase.kind];
	return (
		<article className={styles.purchase} data-state={state}>
			<div className={styles.purchaseThumb}>
				{purchase.thumbnail ? (
					<Image
						src={purchase.thumbnail}
						alt={LIBRARY.PURCHASE_THUMBNAIL_ALT(purchase.productName)}
						width={THUMB_WIDTH}
						height={THUMB_HEIGHT}
						sizes={THUMB_SIZES}
						loading={LAZY}
						className={styles.purchaseImage}
						unoptimized
					/>
				) : (
					<span className={styles.purchasePlaceholder}>
						{LIBRARY.PURCHASE_NO_THUMBNAIL}
					</span>
				)}
				<span className={styles.purchaseKind}>{kindLabel}</span>
			</div>
			<div className={styles.purchaseBody}>
				<div className={styles.purchaseTop}>
					<h3 className={styles.purchaseName}>
						<Link href={marketplaceProductPath(purchase.productSlug)}>
							{purchase.productName}
						</Link>
					</h3>
					<StatusBadge status={ENTITLEMENT_STATUS_COPY[purchase.status]} />
				</div>
				<dl className={styles.facts}>
					<div>
						<dt>{LIBRARY.PURCHASE_LICENSE}</dt>
						<dd>{purchase.licenseName}</dd>
					</div>
					<div>
						<dt>{LIBRARY.PURCHASE_ORDER}</dt>
						<dd className={styles.mono}>{purchase.orderNumber}</dd>
					</div>
					<div>
						<dt>{LIBRARY.PURCHASE_SIZE}</dt>
						<dd>{formatFileSize(purchase.fileSize)}</dd>
					</div>
				</dl>
				{state === PURCHASE_STATE.REVOKED ? (
					<p className={styles.revoked}>
						<strong>{LIBRARY.PURCHASE_REVOKED}</strong>
						{LIBRARY.PURCHASE_REVOKED_BODY}
					</p>
				) : (
					<div className={styles.purchaseActions}>
						<DownloadButton
							entitlementId={purchase.entitlementId}
							productName={purchase.productName}
							kindLabel={kindLabel}
							ready={state === PURCHASE_STATE.READY}
						/>
						{purchase.figmaUrl ? (
							<a
								href={purchase.figmaUrl}
								target={EXTERNAL_TARGET}
								rel={EXTERNAL_REL}
								className={sharedStyles.ghostButton}
								aria-label={LIBRARY.PURCHASE_FIGMA_LABEL(purchase.productName)}
							>
								{LIBRARY.PURCHASE_FIGMA}
							</a>
						) : null}
					</div>
				)}
			</div>
		</article>
	);
};
