import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import {
	TECH_GROUPS,
	type TTechItem,
	type TTechStackGroup,
} from "@/content/tech-stack";
import { TECH_MESSAGE } from "@/messages";
import { TechBadge } from "./tech-badge";
import { gridGroupLabelId } from "./tech-dom";
import styles from "./tech-stack-grid.module.css";

type TTechStackGroupBlockProps = {
	group: TTechStackGroup;
};

const TechStackGroupBlock: FC<TTechStackGroupBlockProps> = (
	props,
): ReactElement => (
	<div className={styles.group}>
		<h3 className={styles.groupLabel} id={gridGroupLabelId(props.group.id)}>
			{props.group.label}
		</h3>
		<ul
			className={styles.list}
			aria-labelledby={gridGroupLabelId(props.group.id)}
		>
			{A.map(
				props.group.items,
				(item: TTechItem): ReactElement => (
					<li key={item.name}>
						<TechBadge item={item} />
					</li>
				),
			)}
		</ul>
	</div>
);

export const TechStackGrid: FC = (): ReactElement => (
	<>
		<div className={styles.groups}>
			{A.map(
				TECH_GROUPS,
				(group: TTechStackGroup): ReactElement => (
					<TechStackGroupBlock group={group} key={group.id} />
				),
			)}
		</div>
		<p className={styles.note}>{TECH_MESSAGE.EVIDENCE_NOTE}</p>
	</>
);
