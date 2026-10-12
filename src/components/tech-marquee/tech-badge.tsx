import type { FC, ReactElement } from "react";
import type { TTechItem } from "@/content/tech-stack";
import { cn } from "@/lib/utils";
import styles from "./tech-badge.module.css";
import { TechLogo } from "./tech-logo";

export type TTechBadgeProps = {
	item: TTechItem;
	label?: string;
	compact?: boolean;
	fromSprite?: boolean;
};

export const TechBadge: FC<TTechBadgeProps> = (props): ReactElement => (
	<span className={cn(styles.badge, props.compact && styles.compact)}>
		<TechLogo item={props.item} fromSprite={props.fromSprite} />
		{props.label ?? props.item.name}
	</span>
);
