import type { FC, ReactElement, ReactNode } from "react";
import styles from "../sections.module.css";

export type TSettingsPanelProps = {
	id: string;
	title: string;
	description: string;
	children: ReactNode;
	danger?: boolean;
};

export const SettingsPanel: FC<TSettingsPanelProps> = (props): ReactElement => (
	<section
		className={styles.settings}
		data-danger={props.danger === true}
		aria-labelledby={props.id}
	>
		<div className={styles.settingsIntro}>
			<h2 id={props.id} className={styles.panelTitle}>
				{props.title}
			</h2>
			<p className={styles.sectionDescription}>{props.description}</p>
		</div>
		<div className={styles.settingsBody}>{props.children}</div>
	</section>
);
