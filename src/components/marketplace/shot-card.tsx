import { A } from "@mobily/ts-belt";
import Image from "next/image";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TStorefrontCard } from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceProductPath } from "@/shared/marketplace-routes";
import { AvailabilityChips } from "./availability-chips";
import { PURCHASE_ANCHOR } from "./dom-anchor";
import { formatIdr } from "./format-idr";
import styles from "./marketplace-ui.module.css";
import { SOURCE_LABEL } from "./option-labels";

export type TShotCardProps = {
	card: TStorefrontCard;
	headingLevel: 2 | 3;
	preload?: boolean;
};

const SHOT_WIDTH = 1200;
const SHOT_HEIGHT = 900;
const SHOT_SIZES =
	"(max-width: 800px) 100vw, (max-width: 1050px) 50vw, (max-width: 1400px) 33vw, 25vw";
const LAZY = "lazy";
const HASH = "#";

const STOREFRONT = MARKETPLACE_MESSAGE.STOREFRONT;

export const ShotCard: FC<TShotCardProps> = (props): ReactElement => {
	const card = props.card;
	const href = marketplaceProductPath(card.slug);
	const Heading = props.headingLevel === 2 ? "h2" : "h3";
	const price =
		card.fromPriceIdr === null
			? STOREFRONT.CARD_NOT_PURCHASABLE
			: `${STOREFRONT.CARD_FROM} ${formatIdr(card.fromPriceIdr)}`;
	return (
		<article className={styles.shotCard}>
			<div className={styles.shot}>
				{card.thumbnail ? (
					<Image
						src={card.thumbnail}
						alt={STOREFRONT.CARD_THUMBNAIL_ALT(card.name)}
						width={SHOT_WIDTH}
						height={SHOT_HEIGHT}
						sizes={SHOT_SIZES}
						className={styles.shotImage}
						{...(props.preload ? { preload: true } : { loading: LAZY })}
						unoptimized
					/>
				) : (
					<span className={styles.shotPlaceholder}>
						{STOREFRONT.CARD_NO_THUMBNAIL}
					</span>
				)}
				<div className={styles.shotOverlay} aria-hidden="true">
					<span className={styles.overlayName}>{card.name}</span>
					<span className={styles.overlayPrice}>{price}</span>
					{A.isNotEmpty(card.purchasable) && (
						<AvailabilityChips options={card.purchasable} onDark />
					)}
				</div>
			</div>
			<div className={styles.shotMeta}>
				<div className={styles.shotTitleRow}>
					<Heading className={styles.shotTitle}>
						<Link href={href} className={styles.shotLink}>
							{card.name}
						</Link>
					</Heading>
					<span className={styles.shotPrice}>{price}</span>
				</div>
				<p className={styles.shotSubline}>
					{card.categoryName ?? SOURCE_LABEL[card.source]}
				</p>
				<div className={styles.shotFooter}>
					{A.isNotEmpty(card.purchasable) && (
						<AvailabilityChips options={card.purchasable} />
					)}
					<Link
						href={`${href}${HASH}${PURCHASE_ANCHOR}`}
						className={styles.quickView}
						aria-label={STOREFRONT.CARD_QUICK_VIEW_LABEL(card.name)}
					>
						{STOREFRONT.CARD_QUICK_VIEW}
					</Link>
				</div>
			</div>
		</article>
	);
};
