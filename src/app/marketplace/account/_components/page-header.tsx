import type { FC, ReactElement } from "react";
import styles from "../account.module.css";

export type TPageHeaderProps = {
	eyebrow: string;
	title: string;
	description: string;
};

export const PageHeader: FC<TPageHeaderProps> = (props): ReactElement => (
	<header className={styles.pageHeader}>
		<p className="eyebrow">{props.eyebrow}</p>
		<h1 className={styles.pageTitle}>{props.title}</h1>
		<p className={styles.pageDescription}>{props.description}</p>
	</header>
);
