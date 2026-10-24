import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

export const SceneComputerVision: FC = (): ReactElement => (
	<svg className={styles.scene} viewBox={VIEW_BOX.SCENE} aria-hidden="true">
		<rect className={styles.ghost} x="8" y="4" width="104" height="52" rx="3" />
		<path
			className={styles.stroke}
			d="M8 11V7a3 3 0 0 1 3-3h4M105 4h4a3 3 0 0 1 3 3v4M112 49v4a3 3 0 0 1-3 3h-4M15 56h-4a3 3 0 0 1-3-3v-4"
		/>
		<rect
			className={styles.fillSoft}
			x="26"
			y="18"
			width="18"
			height="24"
			rx="5"
		/>
		<rect
			className={styles.fillSoft}
			x="72"
			y="22"
			width="14"
			height="20"
			rx="4"
		/>
		<g className={styles.cvScan}>
			<rect className={styles.cvScanLine} x="8" y="0" width="104" height="1" />
			<rect className={styles.cvScanTail} x="8" y="1" width="104" height="10" />
		</g>
		<g className={styles.cvBox}>
			<path
				className={styles.corners}
				d="M24 22v-6h6M40 16h6v6M46 38v6h-6M30 44h-6v-6"
			/>
			<rect
				className={styles.brand}
				x="24"
				y="10"
				width="12"
				height="4"
				rx="1"
			/>
		</g>
		<g className={`${styles.cvBox} ${styles.cvBoxTwo}`}>
			<path
				className={styles.corners}
				d="M70 26v-6h6M82 20h6v6M88 38v6h-6M76 44h-6v-6"
			/>
			<rect
				className={styles.brand}
				x="70"
				y="14"
				width="12"
				height="4"
				rx="1"
			/>
		</g>
	</svg>
);
