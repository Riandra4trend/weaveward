import type { FC, ReactElement } from "react";
import { TECH_MESSAGE } from "@/messages";
import { CURRENT_COLOR } from "./logo-fill";
import { TECH_DOM_ID } from "./tech-dom";
import styles from "./tech-marquee.module.css";

const TOGGLE_ICON_VIEW_BOX = "0 0 24 24";

export const MotionToggle: FC = (): ReactElement => (
	<>
		<input
			className={styles.toggleInput}
			id={TECH_DOM_ID.PAUSE_TOGGLE}
			type="checkbox"
		/>
		<label className={styles.toggle} htmlFor={TECH_DOM_ID.PAUSE_TOGGLE}>
			<svg
				className={styles.pauseIcon}
				viewBox={TOGGLE_ICON_VIEW_BOX}
				fill={CURRENT_COLOR}
				aria-hidden="true"
			>
				<path d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z" />
			</svg>
			<svg
				className={styles.playIcon}
				viewBox={TOGGLE_ICON_VIEW_BOX}
				fill={CURRENT_COLOR}
				aria-hidden="true"
			>
				<path d="M8 5v14l11-7z" />
			</svg>
			{TECH_MESSAGE.PAUSE_ANIMATION}
		</label>
	</>
);
