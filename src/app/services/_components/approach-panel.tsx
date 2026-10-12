import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { SERVICE_MESSAGE } from "@/messages";

const APPROACH_TAGS: readonly string[] = [
	SERVICE_MESSAGE.APPROACH_DESIGN,
	SERVICE_MESSAGE.APPROACH_DELIVERY,
	SERVICE_MESSAGE.APPROACH_EVOLVE,
];

export const ApproachPanel: FC = (): ReactElement => (
	<section
		className="hero-panel service-overview-panel"
		aria-label={SERVICE_MESSAGE.APPROACH_LABEL}
	>
		<span className="eyebrow">{SERVICE_MESSAGE.APPROACH_EYEBROW}</span>
		<div className="approach-diagram" aria-hidden="true">
			<span>{SERVICE_MESSAGE.APPROACH_FROM}</span>
			<Arrow />
			<strong>{SERVICE_MESSAGE.APPROACH_TO}</strong>
		</div>
		<p>{SERVICE_MESSAGE.APPROACH_DESCRIPTION}</p>
		<div className="stack-tags">
			{A.map(
				APPROACH_TAGS,
				(tag: string): ReactElement => (
					<span key={tag}>{tag}</span>
				),
			)}
		</div>
	</section>
);
