import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

export const SceneAutomation: FC = (): ReactElement => (
	<svg className={styles.scene} viewBox={VIEW_BOX.SCENE} aria-hidden="true">
		<path
			className={styles.line}
			d="M32 30h14M72 30h14M43 27l3 3-3 3M83 27l3 3-3 3"
		/>
		<g className={styles.strokeSoft}>
			<rect x="8" y="22" width="24" height="16" rx="3" />
			<rect x="48" y="22" width="24" height="16" rx="3" />
			<rect x="88" y="22" width="24" height="16" rx="3" />
		</g>
		<rect
			className={styles.autoOverlay}
			x="8"
			y="22"
			width="24"
			height="16"
			rx="3"
		/>
		<rect
			className={`${styles.autoOverlay} ${styles.autoTwo}`}
			x="48"
			y="22"
			width="24"
			height="16"
			rx="3"
		/>
		<rect
			className={`${styles.autoOverlay} ${styles.autoThree}`}
			x="88"
			y="22"
			width="24"
			height="16"
			rx="3"
		/>
		<g className={styles.tick}>
			<path className={styles.tickOne} d="M16 47l3 3 5-6" />
			<path className={styles.tickTwo} d="M56 47l3 3 5-6" />
			<path className={styles.tickThree} d="M96 47l3 3 5-6" />
		</g>
		<rect
			className={styles.autoToken}
			x="16.5"
			y="26.5"
			width="7"
			height="7"
			rx="2"
		/>
	</svg>
);
