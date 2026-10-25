import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

const COUNT = { BEFORE: "2", AFTER: "3" } as const;
const ANCHOR_MIDDLE = "middle";

type TPersonProps = { x: number; person: string; box: string };

const Person: FC<TPersonProps> = (props): ReactElement => (
	<g transform={`translate(${props.x} 40)`}>
		<g className={props.person}>
			<circle className={styles.fillSoft} cx="0" cy="-10" r="3" />
			<rect
				className={styles.fillSoft}
				x="-4"
				y="-6"
				width="8"
				height="14"
				rx="3"
			/>
			<g className={props.box}>
				<path
					className={styles.corners}
					d="M-7 -11v-4h4M3 -15h4v4M7 7v4h-4M-3 11h-4v-4"
				/>
				<rect
					className={styles.brand}
					x="-7"
					y="-20"
					width="9"
					height="3.5"
					rx="1"
				/>
			</g>
		</g>
	</g>
);

export const SceneComputerVision: FC = (): ReactElement => (
	<svg className={styles.scene} viewBox={VIEW_BOX.SCENE} aria-hidden="true">
		<g className={styles.strokeSoft}>
			<rect x="5" y="6" width="13" height="9" rx="2" />
			<circle cx="11.5" cy="10.5" r="2.4" />
			<path d="M18 9l4-2v7l-4-2" />
		</g>
		<circle className={styles.cvRec} cx="8" cy="8.5" r="1" />
		<rect className={styles.ghost} x="26" y="4" width="88" height="52" rx="3" />
		<path
			className={styles.stroke}
			d="M26 11V7a3 3 0 0 1 3-3h4M107 4h4a3 3 0 0 1 3 3v4M114 49v4a3 3 0 0 1-3 3h-4M33 56h-4a3 3 0 0 1-3-3v-4"
		/>
		<path className={styles.line} d="M30 50h80" />
		<Person
			x={44}
			person={`${styles.cvPerson} ${styles.cvPersonA}`}
			box={styles.cvBox}
		/>
		<Person
			x={66}
			person={`${styles.cvPerson} ${styles.cvPersonB}`}
			box={styles.cvBox}
		/>
		<Person
			x={92}
			person={styles.cvWalker}
			box={`${styles.cvBox} ${styles.cvBoxNew}`}
		/>
		<g className={styles.cvScan}>
			<rect className={styles.cvScanLine} x="26" y="0" width="88" height="1" />
			<rect className={styles.cvScanTail} x="26" y="1" width="88" height="8" />
		</g>
		<g className={styles.cvBadge}>
			<rect
				className={styles.brand}
				x="94"
				y="8"
				width="16"
				height="10"
				rx="2.5"
			/>
			<text
				className={`${styles.label} ${styles.cvCountBefore}`}
				x="102"
				y="15.5"
				textAnchor={ANCHOR_MIDDLE}
			>
				{COUNT.BEFORE}
			</text>
			<text
				className={`${styles.label} ${styles.cvCountAfter}`}
				x="102"
				y="15.5"
				textAnchor={ANCHOR_MIDDLE}
			>
				{COUNT.AFTER}
			</text>
		</g>
	</svg>
);
