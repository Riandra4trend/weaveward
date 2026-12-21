import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../account.module.css";

export type TEmptyStateAction = {
	label: string;
	href: string;
};

export type TEmptyStateProps = {
	title: string;
	body: string;
	action?: TEmptyStateAction;
};

export const EmptyState: FC<TEmptyStateProps> = (props): ReactElement => (
	<div className={styles.empty}>
		<span className={styles.emptyMark} aria-hidden="true" />
		<h2 className={styles.emptyTitle}>{props.title}</h2>
		<p className={styles.emptyBody}>{props.body}</p>
		{props.action ? (
			<Link href={props.action.href} className={styles.primaryButton}>
				{props.action.label}
				<span aria-hidden="true">{MARKETPLACE_MESSAGE.ACCOUNT.ARROW}</span>
			</Link>
		) : null}
	</div>
);
