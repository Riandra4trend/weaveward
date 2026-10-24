import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

export const SceneMobileApps: FC = (): ReactElement => (
	<svg className={styles.scene} viewBox={VIEW_BOX.SCENE} aria-hidden="true">
		<g className={styles.mobileProto}>
			<rect
				className={styles.strokeGhost}
				x="72"
				y="18"
				width="34"
				height="22"
				rx="3"
			/>
			<g className={styles.fillFaint}>
				<rect x="78" y="24" width="20" height="1.5" rx="0.75" />
				<rect x="78" y="29" width="14" height="1.5" rx="0.75" />
			</g>
		</g>
		<g className={styles.mobilePhone}>
			<rect
				className={styles.stroke}
				x="34"
				y="6"
				width="26"
				height="48"
				rx="6"
			/>
			<g className={styles.fillFaint}>
				<rect x="43" y="8.5" width="8" height="1.5" rx="0.75" />
				<rect x="38" y="12" width="18" height="3" rx="1" />
			</g>
			<rect
				className={styles.mobileRow}
				x="38"
				y="17"
				width="18"
				height="4"
				rx="1"
			/>
			<rect
				className={`${styles.mobileRow} ${styles.rowTwo}`}
				x="38"
				y="24"
				width="18"
				height="4"
				rx="1"
			/>
			<rect
				className={`${styles.mobileRow} ${styles.rowThree}`}
				x="38"
				y="31"
				width="18"
				height="4"
				rx="1"
			/>
			<rect
				className={styles.mobileButton}
				x="38"
				y="42"
				width="18"
				height="6"
				rx="1.5"
			/>
			<rect
				className={styles.mobileNote}
				x="39"
				y="11"
				width="16"
				height="5"
				rx="2"
			/>
		</g>
	</svg>
);
