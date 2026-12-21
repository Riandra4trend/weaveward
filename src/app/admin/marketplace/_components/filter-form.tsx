import Link from "next/link";
import type { FC, ReactElement, ReactNode } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../marketplace-admin.module.css";

type TFilterFormProps = {
	action: string;
	label: string;
	children: ReactNode;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const GET = "get";

export const FilterForm: FC<TFilterFormProps> = (props): ReactElement => (
	<form
		className={styles.filters}
		method={GET}
		action={props.action}
		aria-label={props.label}
	>
		{props.children}
		<div className={styles.actions}>
			<button className={styles.button} type="submit">
				{SHELL.APPLY_FILTERS}
			</button>
			<Link className={styles.buttonGhost} href={props.action}>
				{SHELL.CLEAR_FILTERS}
			</Link>
		</div>
	</form>
);
