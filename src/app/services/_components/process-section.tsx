import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { ordinalLabel } from "@/components/company-page/ordinal-label";
import { SectionHeading } from "@/components/section-heading";
import { processSteps } from "@/content/process";
import type { TProcessStep } from "@/content/types";

export type TProcessSectionProps = {
	className: string;
	eyebrow: string;
	title: string;
	description: string;
};

export const ProcessSection: FC<TProcessSectionProps> = (
	props,
): ReactElement => (
	<section className={`section ${props.className}`}>
		<div className="container">
			<SectionHeading
				eyebrow={props.eyebrow}
				title={props.title}
				description={props.description}
			/>
			<div className="grid-4 process-grid">
				{A.mapWithIndex(
					processSteps,
					(index: number, step: TProcessStep): ReactElement => (
						<div className="process-card" key={step.title}>
							<span className="number-label">{ordinalLabel(index)}</span>
							<h3>{step.title}</h3>
							<p>{step.body}</p>
							<p className="process-outcome">{step.outcome}</p>
						</div>
					),
				)}
			</div>
		</div>
	</section>
);
