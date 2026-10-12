import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TTechItem, TTechStackGroup } from "@/content/tech-stack";
import { cn } from "@/lib/utils";
import { marqueeDuration } from "./marquee-data";
import { TechBadge } from "./tech-badge";
import { marqueeRowLabelId } from "./tech-dom";
import styles from "./tech-marquee.module.css";

export type TTechMarqueeRowProps = {
	group: TTechStackGroup;
};

type TTechMarqueeListProps = {
	items: readonly TTechItem[];
	labelledBy?: string;
	duplicate?: boolean;
};

const TechMarqueeList: FC<TTechMarqueeListProps> = (props): ReactElement => (
	<ul
		className={cn(styles.list, props.duplicate && styles.duplicate)}
		aria-labelledby={props.labelledBy}
		aria-hidden={props.duplicate}
	>
		{A.map(
			props.items,
			(item: TTechItem): ReactElement => (
				<li className={styles.item} key={item.name}>
					<TechBadge item={item} fromSprite />
				</li>
			),
		)}
	</ul>
);

export const TechMarqueeRow: FC<TTechMarqueeRowProps> = (
	props,
): ReactElement => (
	<div className={styles.row}>
		<h3 className={styles.rowLabel} id={marqueeRowLabelId(props.group.id)}>
			{props.group.label}
		</h3>
		<div className={styles.viewport}>
			<div
				className={styles.track}
				style={{
					animationDuration: marqueeDuration(A.length(props.group.items)),
				}}
			>
				<TechMarqueeList
					items={props.group.items}
					labelledBy={marqueeRowLabelId(props.group.id)}
				/>
				<TechMarqueeList items={props.group.items} duplicate />
			</div>
		</div>
	</div>
);
