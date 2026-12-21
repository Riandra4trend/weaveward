import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../auth.module.css";

const ACCOUNT = MARKETPLACE_MESSAGE.ACCOUNT;

const VALUE_POINTS: readonly string[] = [
	ACCOUNT.VALUE_POINT_DOWNLOADS,
	ACCOUNT.VALUE_POINT_RECEIPTS,
	ACCOUNT.VALUE_POINT_LICENSES,
	ACCOUNT.VALUE_POINT_UPDATES,
];

export const AuthValuePanel: FC = (): ReactElement => (
	<aside className={styles.value}>
		<div className={styles.valueGlow} aria-hidden="true" />
		<p className={styles.valueEyebrow}>{ACCOUNT.VALUE_EYEBROW}</p>
		<h2 className={styles.valueTitle}>{ACCOUNT.VALUE_TITLE}</h2>
		<p className={styles.valueBody}>{ACCOUNT.VALUE_BODY}</p>
		<ul className={styles.valuePoints}>
			{A.map(
				VALUE_POINTS,
				(point: string): ReactElement => (
					<li key={point}>
						<span className={styles.valueTick} aria-hidden="true" />
						{point}
					</li>
				),
			)}
		</ul>
		<p className={styles.valueFootnote}>{ACCOUNT.VALUE_FOOTNOTE}</p>
	</aside>
);
