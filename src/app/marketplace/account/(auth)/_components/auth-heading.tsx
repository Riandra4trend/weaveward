import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../auth.module.css";

export type TAuthHeadingProps = {
	title: string;
	description: string;
};

export const AuthHeading: FC<TAuthHeadingProps> = (props): ReactElement => (
	<header className={styles.heading}>
		<p className="eyebrow">{MARKETPLACE_MESSAGE.ACCOUNT.VALUE_EYEBROW}</p>
		<h1 className={styles.title}>{props.title}</h1>
		<p className={styles.description}>{props.description}</p>
	</header>
);
