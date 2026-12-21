import type { FC, ReactElement } from "react";
import styles from "../marketplace-admin.module.css";

type TEmptyStateProps = {
	title: string;
	description?: string;
};

export const EmptyState: FC<TEmptyStateProps> = (props): ReactElement => (
	<div className={styles.empty}>
		<strong>{props.title}</strong>
		{props.description ? <p>{props.description}</p> : null}
	</div>
);
