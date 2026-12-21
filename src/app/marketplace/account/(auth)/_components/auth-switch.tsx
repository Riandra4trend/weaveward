import Link from "next/link";
import type { FC, ReactElement } from "react";
import styles from "../auth.module.css";

export type TAuthSwitchProps = {
	prompt?: string;
	label: string;
	href: string;
};

export const AuthSwitch: FC<TAuthSwitchProps> = (props): ReactElement => (
	<p className={styles.switch}>
		{props.prompt ? <span>{props.prompt}</span> : null}
		<Link href={props.href} className={styles.switchLink}>
			{props.label}
		</Link>
	</p>
);
