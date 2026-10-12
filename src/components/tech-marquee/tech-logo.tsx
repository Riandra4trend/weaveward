import type { FC, ReactElement } from "react";
import type { TTechItem } from "@/content/tech-stack";
import { anchorPath } from "@/shared/routes";
import { logoFill } from "./logo-fill";
import styles from "./tech-badge.module.css";
import { logoSymbolId } from "./tech-dom";
import { TECH_ICON_VIEW_BOX, TECH_ICONS } from "./tech-icons";
import { techMonogram } from "./tech-monogram";

export type TTechLogoProps = {
	item: TTechItem;
	fromSprite?: boolean;
};

export const TechLogo: FC<TTechLogoProps> = (props): ReactElement => {
	const icon = props.item.icon;
	if (icon === undefined) {
		return (
			<span className={styles.monogram} aria-hidden="true">
				{techMonogram(props.item.name)}
			</span>
		);
	}
	return (
		<svg
			className={styles.logo}
			viewBox={TECH_ICON_VIEW_BOX}
			fill={logoFill(TECH_ICONS[icon].hex)}
			aria-hidden="true"
		>
			{props.fromSprite ? (
				<use href={anchorPath(logoSymbolId(icon))} />
			) : (
				<path d={TECH_ICONS[icon].path} />
			)}
		</svg>
	);
};
