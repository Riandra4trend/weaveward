import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

export const SceneWebApps: FC = (): ReactElement => (
	<svg className={styles.scene} viewBox={VIEW_BOX.SCENE} aria-hidden="true">
		<g className={styles.strokeSoft}>
			<rect x="8" y="4" width="104" height="52" rx="4" />
			<path d="M8 13h104" />
		</g>
		<g className={styles.muted}>
			<circle cx="14" cy="8.5" r="1.25" />
			<circle cx="19" cy="8.5" r="1.25" />
			<circle cx="24" cy="8.5" r="1.25" />
		</g>
		<rect
			className={styles.fillFaint}
			x="34"
			y="7"
			width="32"
			height="3"
			rx="1.5"
		/>
		<rect
			className={styles.fillGhost}
			x="8.75"
			y="13.75"
			width="19.25"
			height="41.5"
		/>
		<g className={styles.fillFaint}>
			<rect x="12" y="20" width="12" height="1.5" rx="0.75" />
			<rect x="12" y="26" width="10" height="1.5" rx="0.75" />
			<rect x="12" y="32" width="11" height="1.5" rx="0.75" />
			<rect x="38" y="38" width="22" height="1.5" rx="0.75" />
			<rect x="38" y="42" width="16" height="1.5" rx="0.75" />
			<rect x="72" y="38" width="22" height="1.5" rx="0.75" />
			<rect x="72" y="42" width="16" height="1.5" rx="0.75" />
		</g>
		<rect
			className={styles.webCardA}
			x="38"
			y="20"
			width="30"
			height="14"
			rx="2"
		/>
		<rect
			className={styles.webCardB}
			x="72"
			y="20"
			width="30"
			height="14"
			rx="2"
		/>
		<rect
			className={styles.webOutline}
			x="71"
			y="19"
			width="32"
			height="16"
			rx="2.5"
		/>
		<circle className={styles.webCursor} cx="52" cy="28" r="2" />
	</svg>
);
