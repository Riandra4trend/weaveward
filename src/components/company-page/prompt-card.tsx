import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { ROUTE } from "@/shared/routes";

export type TPromptCardProps = {
	eyebrow: string;
	title: string;
	description: string;
	linkLabel: string;
};

export const PromptCard: FC<TPromptCardProps> = (props): ReactElement => (
	<div className="service-card service-question-card">
		<span className="eyebrow">{props.eyebrow}</span>
		<h3>{props.title}</h3>
		<p>{props.description}</p>
		<Link href={ROUTE.CONTACT} className="text-link">
			{props.linkLabel} <Arrow />
		</Link>
	</div>
);
