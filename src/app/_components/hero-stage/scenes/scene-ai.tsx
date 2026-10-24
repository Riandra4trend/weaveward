import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

export const SceneAi: FC = (): ReactElement => (
	<svg className={styles.scene} viewBox={VIEW_BOX.SCENE} aria-hidden="true">
		<path
			className={styles.line}
			d="M22 30h19M55 30l17-14M55 30l17 14M80 14l18 12M80 46l18-12"
		/>
		<g className={styles.stroke}>
			<rect x="8" y="21" width="14" height="18" rx="2" />
			<path className={styles.half} d="M11 27h8M11 31h8" />
			<circle cx="48" cy="30" r="7" />
			<circle cx="76" cy="14" r="4" />
			<circle className={styles.aiTool} cx="76" cy="46" r="4" />
			<rect x="98" y="24" width="12" height="12" rx="2" />
		</g>
		<g className={styles.fillFaint}>
			<circle cx="48" cy="25" r="1.2" />
			<circle cx="53" cy="30" r="1.2" />
			<circle cx="48" cy="35" r="1.2" />
			<circle cx="43" cy="30" r="1.2" />
		</g>
		<rect
			className={styles.aiOverlay}
			x="98"
			y="24"
			width="12"
			height="12"
			rx="2"
		/>
		<path className={styles.aiCheck} d="M101 30.5l2.5 2.5 5.5-6" />
		<circle className={styles.aiRing} cx="48" cy="30" r="7" />
		<circle className={styles.aiPulse} r="3" />
	</svg>
);
