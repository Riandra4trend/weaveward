import type { FC, ReactElement, ReactNode } from "react";
import styles from "../marketplace-admin.module.css";

type TFieldRowProps = {
	label: string;
	children: ReactNode;
};

export const FieldRow: FC<TFieldRowProps> = (props): ReactElement => (
	<div className={styles.cardRow}>
		<dt className={styles.muted}>{props.label}</dt>
		<dd>{props.children}</dd>
	</div>
);
