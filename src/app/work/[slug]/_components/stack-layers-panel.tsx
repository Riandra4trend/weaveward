import type { TStackLayerRow } from "@/lib/case-study/layer-rows";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import styles from "./engineering.module.css";
import { TechChips } from "./tech-chips";

export type TStackLayersPanelProps = {
	title: string;
	rows: readonly TStackLayerRow[];
};

export const StackLayersPanel: FC<TStackLayersPanelProps> = (
	props,
): ReactElement => (
	<div className={styles.stack}>
		<h3 className={styles.panelTitle}>{props.title}</h3>
		<dl className={styles.layers}>
			{A.map(
				props.rows,
				(row: TStackLayerRow): ReactElement => (
					<div key={row.layer} className={styles.layer}>
						<dt className={styles.layerLabel}>{row.label}</dt>
						<dd className={styles.layerItems}>
							<TechChips items={row.items} />
						</dd>
					</div>
				),
			)}
		</dl>
	</div>
);
