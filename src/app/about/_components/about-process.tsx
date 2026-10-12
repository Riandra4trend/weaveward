import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { ordinalLabel } from "@/components/company-page/ordinal-label";
import { SectionHeading } from "@/components/section-heading";
import { processSteps } from "@/content/process";
import type { TProcessStep } from "@/content/types";
import { ABOUT_MESSAGE } from "@/messages";
import { ABOUT_SECTION_ID } from "../_constants/about";

export const AboutProcess: FC = (): ReactElement => (
	<section id={ABOUT_SECTION_ID.PROCESS} className="section section-dark">
		<div className="container">
			<SectionHeading
				eyebrow={ABOUT_MESSAGE.PROCESS_EYEBROW}
				title={ABOUT_MESSAGE.PROCESS_TITLE}
				description={ABOUT_MESSAGE.PROCESS_DESCRIPTION}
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
