import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import styles from "./story.module.css";

export type TTechChipsProps = {
	items: readonly string[];
};

export const TechChips: FC<TTechChipsProps> = (props): ReactElement => (
	<ul className={styles.chips}>
		{A.map(
			props.items,
			(item: string): ReactElement => (
				<li key={item} className={styles.chip}>
					{item}
				</li>
			),
		)}
	</ul>
);
