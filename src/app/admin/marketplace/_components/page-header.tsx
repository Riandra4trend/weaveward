import type { FC, ReactElement, ReactNode } from "react";
import styles from "../marketplace-admin.module.css";

type TPageHeaderProps = {
	eyebrow?: string;
	title: string;
	description?: string;
	actions?: ReactNode;
};

export const PageHeader: FC<TPageHeaderProps> = (props): ReactElement => (
	<header className={styles.header}>
		<div>
			{props.eyebrow ? <p className={styles.eyebrow}>{props.eyebrow}</p> : null}
			<h1 className={styles.title}>{props.title}</h1>
			{props.description ? (
				<p className={styles.lead}>{props.description}</p>
			) : null}
		</div>
		{props.actions ? (
			<div className={styles.actions}>{props.actions}</div>
		) : null}
	</header>
);
