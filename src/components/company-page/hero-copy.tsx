import type { FC, ReactElement, ReactNode } from "react";
import { Eyebrow } from "@/components/eyebrow";
import styles from "./company-page.module.css";

export type THeroCopyProps = {
	eyebrow: string;
	title: string;
	description: string;
	children: ReactNode;
};

export const HeroCopy: FC<THeroCopyProps> = (props): ReactElement => (
	<div className="hero-copy">
		<Eyebrow>{props.eyebrow}</Eyebrow>
		<h1 className={styles.lines}>{props.title}</h1>
		<p>{props.description}</p>
		<div className="hero-actions">{props.children}</div>
	</div>
);
