import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import styles from "../cart.module.css";

type TCartEmptyProps = {
	title: string;
	body: string;
	action: string;
};

export const CartEmpty: FC<TCartEmptyProps> = (props): ReactElement => (
	<div className={styles.empty}>
		<h2 className={styles.emptyTitle}>{props.title}</h2>
		<p className={styles.emptyBody}>{props.body}</p>
		<Link href={MARKETPLACE_PATH.CATALOG} className="button button-primary">
			{props.action}
		</Link>
	</div>
);
