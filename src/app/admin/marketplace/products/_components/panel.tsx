import { type FC, type ReactElement, type ReactNode, useId } from "react";
import styles from "../../marketplace-admin.module.css";

type TPanelProps = {
	title: string;
	lead?: string;
	children: ReactNode;
};

export const Panel: FC<TPanelProps> = (props): ReactElement => {
	const titleId = useId();
	return (
		<section className={styles.panel} aria-labelledby={titleId}>
			<h2 id={titleId} className={styles.panelTitle}>
				{props.title}
			</h2>
			{props.lead ? <p className={styles.panelLead}>{props.lead}</p> : null}
			<div className={styles.fieldset}>{props.children}</div>
		</section>
	);
};
