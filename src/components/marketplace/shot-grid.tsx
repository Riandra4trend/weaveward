import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TStorefrontCard } from "@/lib/marketplace/storefront/types";
import { cn } from "@/lib/utils";
import styles from "./marketplace-ui.module.css";
import { ShotCard } from "./shot-card";

export type TShotGridProps = {
	cards: readonly TStorefrontCard[];
	headingLevel: 2 | 3;
	label: string;
	wide?: boolean;
	preloadCount?: number;
};

export const ShotGrid: FC<TShotGridProps> = (props): ReactElement => (
	<ul
		className={cn(styles.shotGrid, props.wide && styles.shotGridWide)}
		aria-label={props.label}
	>
		{A.mapWithIndex(
			props.cards,
			(index: number, card: TStorefrontCard): ReactElement => (
				<li key={card.slug}>
					<ShotCard
						card={card}
						headingLevel={props.headingLevel}
						preload={index < (props.preloadCount ?? 0)}
					/>
				</li>
			),
		)}
	</ul>
);
