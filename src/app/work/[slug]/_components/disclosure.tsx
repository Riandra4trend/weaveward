import type { FC, ReactElement, ReactNode } from "react";
import styles from "./disclosure.module.css";

export type TDisclosureProps = {
	summary: string;
	children: ReactNode;
};

export const Disclosure: FC<TDisclosureProps> = (props): ReactElement => (
	<details className={styles.disclosure}>
		<summary className={styles.summary}>
			{props.summary}
			<span className={styles.icon} aria-hidden />
		</summary>
		<div className={styles.content}>{props.children}</div>
	</details>
);
