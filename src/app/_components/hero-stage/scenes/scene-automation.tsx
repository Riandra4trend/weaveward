import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

export const SceneAutomation: FC = (): ReactElement => (
	<svg className={styles.scene} viewBox={VIEW_BOX.SCENE} aria-hidden="true">
		<circle className={styles.strokeSoft} cx="13" cy="30" r="6" />
		<path
			className={styles.autoBolt}
			d="M14 25l-3.5 5.5h3l-1 4.5 3.5-5.5h-3Z"
		/>
		<path className={styles.line} d="M19 30h6M43 30h7M48 27l3 3-3 3" />
		<g className={styles.autoGear}>
			<circle className={styles.strokeSoft} cx="34" cy="30" r="5.5" />
			<circle className={styles.strokeSoft} cx="34" cy="30" r="1.8" />
			<path
				className={styles.strokeSoft}
				d="M34 21.5v3M34 35.5v3M25.5 30h3M39.5 30h3M28 24l2.1 2.1M37.9 33.9l2.1 2.1M40 24l-2.1 2.1M30.1 33.9 28 36"
			/>
		</g>
		<g className={styles.strokeSoft}>
			<rect x="54" y="22" width="16" height="16" rx="3" />
			<rect x="78" y="22" width="16" height="16" rx="3" />
			<rect x="102" y="22" width="14" height="16" rx="3" />
		</g>
		<rect
			className={styles.autoOverlay}
			x="54"
			y="22"
			width="16"
			height="16"
			rx="3"
		/>
		<rect
			className={`${styles.autoOverlay} ${styles.autoTwo}`}
			x="78"
			y="22"
			width="16"
			height="16"
			rx="3"
		/>
		<rect
			className={`${styles.autoOverlay} ${styles.autoThree}`}
			x="102"
			y="22"
			width="14"
			height="16"
			rx="3"
		/>
		<g className={styles.stroke}>
			<path d="M59 26.5h6v7h-6zM60.5 29.5h3M60.5 31.5h3" />
			<path d="M82 27h8v6h-8zM82 30h8M86 27v6" />
			<path d="M105.5 30l7-3.5-2.5 7-1.5-2.5z" />
		</g>
		<path
			className={styles.line}
			d="M70 30h8M75 27l3 3-3 3M94 30h8M99 27l3 3-3 3"
		/>
		<g className={styles.tick}>
			<path className={styles.tickOne} d="M59 44l2 2 4-4" />
			<path className={styles.tickTwo} d="M83 44l2 2 4-4" />
			<path className={styles.tickThree} d="M106 44l2 2 4-4" />
		</g>
	</svg>
);
