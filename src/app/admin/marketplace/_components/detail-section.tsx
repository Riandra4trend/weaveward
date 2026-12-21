import { type FC, type ReactElement, type ReactNode, useId } from "react";
import styles from "../marketplace-admin.module.css";

type TDetailSectionProps = {
	title: string;
	lead?: string;
	actions?: ReactNode;
	children: ReactNode;
};

export const DetailSection: FC<TDetailSectionProps> = (props): ReactElement => {
	const titleId = useId();
	return (
		<section className={styles.stack} aria-labelledby={titleId}>
			<div className={styles.panelHead}>
				<div>
					<h2 id={titleId} className={styles.panelTitle}>
						{props.title}
					</h2>
					{props.lead ? <p className={styles.muted}>{props.lead}</p> : null}
				</div>
				{props.actions ? (
					<div className={styles.actions}>{props.actions}</div>
				) : null}
			</div>
			{props.children}
		</section>
	);
};
