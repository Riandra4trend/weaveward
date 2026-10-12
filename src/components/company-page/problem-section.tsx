import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { SectionHeading } from "@/components/section-heading";
import type { TTitledText } from "@/content/types";
import { ordinalLabel } from "./ordinal-label";

export type TProblemSectionProps = {
	eyebrow: string;
	title: string;
	description: string;
	problems: readonly TTitledText[];
};

export const ProblemSection: FC<TProblemSectionProps> = (
	props,
): ReactElement => (
	<section className="section">
		<div className="container">
			<SectionHeading
				eyebrow={props.eyebrow}
				title={props.title}
				description={props.description}
			/>
			<div className="grid-3">
				{A.mapWithIndex(
					props.problems,
					(index: number, problem: TTitledText): ReactElement => (
						<div className="detail-card" key={problem.title}>
							<span className="number-label">{ordinalLabel(index)}</span>
							<h3>{problem.title}</h3>
							<p>{problem.body}</p>
						</div>
					),
				)}
			</div>
		</div>
	</section>
);
