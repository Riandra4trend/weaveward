import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

const FULL_PATH = 100;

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
			width="18"
			height="41.5"
		/>
		<g className={styles.fillFaint}>
			<rect x="12" y="20" width="10" height="1.5" rx="0.75" />
			<rect x="12" y="26" width="8" height="1.5" rx="0.75" />
			<rect x="12" y="32" width="9" height="1.5" rx="0.75" />
		</g>
		<g className={styles.fillGhost}>
			<rect x="32" y="17" width="24" height="11" rx="2" />
			<rect x="60" y="17" width="24" height="11" rx="2" />
			<rect x="88" y="17" width="20" height="11" rx="2" />
		</g>
		<g className={styles.fillFaint}>
			<rect x="35" y="19.5" width="8" height="1.3" rx="0.65" />
			<rect x="63" y="19.5" width="8" height="1.3" rx="0.65" />
			<rect x="91" y="19.5" width="8" height="1.3" rx="0.65" />
		</g>
		<rect
			className={`${styles.webKpi} ${styles.webKpiA}`}
			x="35"
			y="23"
			width="14"
			height="2.5"
			rx="1"
		/>
		<rect
			className={`${styles.webKpi} ${styles.webKpiB}`}
			x="63"
			y="23"
			width="18"
			height="2.5"
			rx="1"
		/>
		<rect
			className={`${styles.webKpi} ${styles.webKpiC}`}
			x="91"
			y="23"
			width="10"
			height="2.5"
			rx="1"
		/>
		<rect
			className={styles.webTileGlow}
			x="59"
			y="16"
			width="26"
			height="13"
			rx="2.5"
		/>
		<rect
			className={styles.ghost}
			x="32"
			y="32"
			width="48"
			height="20"
			rx="2"
		/>
		<path className={styles.line} d="M32 42h48M32 47h48" />
		<path
			className={styles.webArea}
			d="M35 48 44 44 52 46 60 39 68 41 77 35V52H35Z"
		/>
		<path
			className={styles.webLine}
			d="M35 48 44 44 52 46 60 39 68 41 77 35"
			pathLength={FULL_PATH}
		/>
		<circle className={styles.webDotEnd} cx="77" cy="35" r="1.6" />
		<rect
			className={`${styles.webBar} ${styles.webBarA}`}
			x="86"
			y="38"
			width="4"
			height="14"
		/>
		<rect
			className={`${styles.webBar} ${styles.webBarB}`}
			x="93"
			y="34"
			width="4"
			height="18"
		/>
		<rect
			className={`${styles.webBar} ${styles.webBarC}`}
			x="100"
			y="41"
			width="4"
			height="11"
		/>
		<circle className={styles.webCursor} cx="40" cy="22" r="2" />
	</svg>
);
