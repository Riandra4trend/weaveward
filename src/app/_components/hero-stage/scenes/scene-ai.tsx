import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

export const SceneAi: FC = (): ReactElement => (
	<svg className={styles.scene} viewBox={VIEW_BOX.SCENE} aria-hidden="true">
		<rect className={styles.ghost} x="6" y="4" width="108" height="52" rx="4" />
		<rect
			className={styles.fillGhost}
			x="12"
			y="9"
			width="46"
			height="10"
			rx="3"
		/>
		<g className={styles.fillFaint}>
			<rect x="16" y="12" width="30" height="1.4" rx="0.7" />
			<rect x="16" y="15.4" width="20" height="1.4" rx="0.7" />
		</g>
		<circle className={styles.strokeSoft} cx="18" cy="31" r="5" />
		<path
			className={styles.aiSpark}
			d="m18 27.5 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z"
		/>
		<g className={styles.fillFaint}>
			<circle
				className={`${styles.aiDot} ${styles.aiDotA}`}
				cx="28"
				cy="31"
				r="1.3"
			/>
			<circle
				className={`${styles.aiDot} ${styles.aiDotB}`}
				cx="32"
				cy="31"
				r="1.3"
			/>
			<circle
				className={`${styles.aiDot} ${styles.aiDotC}`}
				cx="36"
				cy="31"
				r="1.3"
			/>
		</g>
		<rect
			className={styles.fillGhost}
			x="44"
			y="26"
			width="64"
			height="9"
			rx="3"
		/>
		<rect
			className={`${styles.aiLine} ${styles.aiLineA}`}
			x="48"
			y="28.5"
			width="44"
			height="1.4"
			rx="0.7"
		/>
		<rect
			className={`${styles.aiLine} ${styles.aiLineB}`}
			x="48"
			y="31.8"
			width="30"
			height="1.4"
			rx="0.7"
		/>
		<path className={styles.aiCheck} d="M99 30.5l1.8 1.8 3.2-3.5" />
		<g className={styles.strokeSoft}>
			<rect x="28" y="41" width="18" height="8" rx="2" />
			<rect x="50" y="41" width="18" height="8" rx="2" />
			<rect x="72" y="41" width="18" height="8" rx="2" />
		</g>
		<rect
			className={`${styles.aiChip} ${styles.aiChipA}`}
			x="28"
			y="41"
			width="18"
			height="8"
			rx="2"
		/>
		<rect
			className={`${styles.aiChip} ${styles.aiChipB}`}
			x="50"
			y="41"
			width="18"
			height="8"
			rx="2"
		/>
		<rect
			className={`${styles.aiChip} ${styles.aiChipC}`}
			x="72"
			y="41"
			width="18"
			height="8"
			rx="2"
		/>
		<g className={styles.stroke}>
			<circle cx="33.5" cy="44.5" r="1.8" />
			<path d="m35 46 1.5 1.5M39 43.5h4M39 45.5h3" />
			<path d="M55 43h7v3.5h-7zM55 44.5h7" />
			<path d="M61 42.5h0M77 43h8v4h-8zM77 43l4 2.5 4-2.5" />
		</g>
	</svg>
);
