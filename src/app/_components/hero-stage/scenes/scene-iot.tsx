import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

export const SceneIot: FC = (): ReactElement => (
	<svg className={styles.scene} viewBox={VIEW_BOX.SCENE} aria-hidden="true">
		<g className={styles.strokeSoft}>
			<rect x="8" y="8" width="18" height="12" rx="2" />
			<path d="M26 14h4" />
			<rect x="8" y="40" width="18" height="12" rx="2" />
			<path d="M26 46h4" />
			<rect x="82" y="19" width="30" height="22" rx="3" />
		</g>
		<g className={styles.fillFaint}>
			<circle cx="31" cy="14" r="1.5" />
			<circle cx="31" cy="46" r="1.5" />
		</g>
		<path className={styles.iotArc} d="M35.95 9.05A7 7 0 0 1 35.95 18.95" />
		<path
			className={`${styles.iotArc} ${styles.iotArcTwo}`}
			d="M39.49 5.51A12 12 0 0 1 39.49 22.49"
		/>
		<path
			className={`${styles.iotArc} ${styles.iotArcThree}`}
			d="M43.02 1.98A17 17 0 0 1 43.02 26.02"
		/>
		<path
			className={`${styles.iotArc} ${styles.iotLate}`}
			d="M35.95 41.05A7 7 0 0 1 35.95 50.95"
		/>
		<path
			className={`${styles.iotArc} ${styles.iotLate} ${styles.iotArcTwo}`}
			d="M39.49 37.51A12 12 0 0 1 39.49 54.49"
		/>
		<path
			className={`${styles.iotArc} ${styles.iotLate} ${styles.iotArcThree}`}
			d="M43.02 33.98A17 17 0 0 1 43.02 58.02"
		/>
		<path className={styles.dashed} d="M62 30h20" />
		<rect
			className={`${styles.iotBar} ${styles.iotBarA}`}
			x="88"
			y="25"
			width="3"
			height="12"
		/>
		<rect
			className={`${styles.iotBar} ${styles.iotBarB}`}
			x="95"
			y="29"
			width="3"
			height="8"
		/>
		<rect
			className={`${styles.iotBar} ${styles.iotBarC}`}
			x="102"
			y="21"
			width="3"
			height="16"
		/>
		<circle className={styles.iotDot} cx="108" cy="23" r="2" />
	</svg>
);
