import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import { ShotGrid } from "@/components/marketplace/shot-grid";
import type { TStorefrontCard } from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../marketplace-home.module.css";

export type THomeRowProps = {
	id: string;
	eyebrow: string;
	title: string;
	cards: readonly TStorefrontCard[];
	href: string;
	preloadCount?: number;
	soft?: boolean;
};

export const HomeRow: FC<THomeRowProps> = (props): ReactElement => (
	<section
		className={props.soft ? `${styles.band} ${styles.bandSoft}` : styles.band}
		id={props.id}
		aria-label={props.title}
	>
		<div className="container">
			<div className="section-top">
				<SectionHeading eyebrow={props.eyebrow} title={props.title} />
				<Link href={props.href} className="text-link">
					{MARKETPLACE_MESSAGE.HOME.SEE_ALL}
					<Arrow />
				</Link>
			</div>
			<ShotGrid
				cards={props.cards}
				headingLevel={3}
				label={props.title}
				preloadCount={props.preloadCount}
			/>
		</div>
	</section>
);
