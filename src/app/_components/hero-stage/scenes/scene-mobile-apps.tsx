import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

const FULL_PATH = 100;

export const SceneMobileApps: FC = (): ReactElement => (
	<svg className={styles.scene} viewBox={VIEW_BOX.SCENE} aria-hidden="true">
		<g className={styles.mobileProto}>
			<rect
				className={styles.strokeGhost}
				x="70"
				y="16"
				width="36"
				height="26"
				rx="3"
			/>
			<g className={styles.fillFaint}>
				<rect x="75" y="21" width="20" height="1.5" rx="0.75" />
				<rect x="75" y="26" width="14" height="1.5" rx="0.75" />
				<rect x="75" y="31" width="24" height="1.5" rx="0.75" />
			</g>
			<rect
				className={styles.mobileStatus}
				x="75"
				y="35.5"
				width="12"
				height="4"
				rx="2"
			/>
		</g>
		<g className={styles.mobilePhone}>
			<rect
				className={styles.stroke}
				x="32"
				y="6"
				width="28"
				height="48"
				rx="6"
			/>
			<g className={styles.fillFaint}>
				<rect x="42" y="8.5" width="8" height="1.5" rx="0.75" />
				<rect x="36" y="12" width="20" height="3" rx="1" />
				<circle cx="40" cy="50.5" r="1.1" />
				<circle cx="46" cy="50.5" r="1.1" />
				<circle cx="52" cy="50.5" r="1.1" />
			</g>
			<rect
				className={styles.fillGhost}
				x="36"
				y="17"
				width="20"
				height="22"
				rx="1.5"
			/>
			<path className={styles.line} d="M41 17v22M51 17v22M36 24h20M36 32h20" />
			<path
				className={styles.mobileRoute}
				d="M38 36 43 31 46 33 51 26 54 21"
				pathLength={FULL_PATH}
			/>
			<path
				className={styles.mobilePin}
				d="M54 15a2.5 2.5 0 0 1 2.5 2.5c0 1.8-2.5 4.5-2.5 4.5s-2.5-2.7-2.5-4.5A2.5 2.5 0 0 1 54 15Z"
			/>
			<circle className={styles.cyanFill} cx="38" cy="36" r="1.6" />
			<circle className={styles.mobilePing} cx="38" cy="36" r="1.6" />
			<rect
				className={styles.mobileButton}
				x="36"
				y="42"
				width="20"
				height="5"
				rx="1.5"
			/>
			<rect
				className={styles.mobileNote}
				x="37"
				y="11"
				width="18"
				height="5"
				rx="2"
			/>
		</g>
	</svg>
);
