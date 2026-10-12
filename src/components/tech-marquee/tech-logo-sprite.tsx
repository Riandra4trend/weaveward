import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TTechIcon } from "@/content/tech-stack";
import styles from "./tech-badge.module.css";
import { logoSymbolId } from "./tech-dom";
import { TECH_ICON_VIEW_BOX, TECH_ICONS } from "./tech-icons";

export type TTechLogoSpriteProps = {
	icons: readonly TTechIcon[];
};

export const TechLogoSprite: FC<TTechLogoSpriteProps> = (
	props,
): ReactElement => (
	<svg className={styles.sprite} aria-hidden="true">
		<defs>
			{A.map(
				props.icons,
				(icon: TTechIcon): ReactElement => (
					<symbol
						id={logoSymbolId(icon)}
						viewBox={TECH_ICON_VIEW_BOX}
						key={icon}
					>
						<path d={TECH_ICONS[icon].path} />
					</symbol>
				),
			)}
		</defs>
	</svg>
);
