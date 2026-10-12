import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { ordinalLabel } from "@/components/company-page/ordinal-label";
import { SectionHeading } from "@/components/section-heading";
import { processSteps } from "@/content/process";
import type { TProcessStep } from "@/content/types";
import { HOME_MESSAGE } from "@/messages";

export const HomeProcess: FC = (): ReactElement => (
	<section className="section section-dark">
		<div className="container">
			<div className="section-top">
				<SectionHeading
					eyebrow={HOME_MESSAGE.PROCESS_EYEBROW}
					title={HOME_MESSAGE.PROCESS_TITLE}
					description={HOME_MESSAGE.PROCESS_DESCRIPTION}
				/>
				<span className="process-aside">
					{HOME_MESSAGE.PROCESS_ASIDE_FIRST}
					<br />
					{HOME_MESSAGE.PROCESS_ASIDE_SECOND}
				</span>
			</div>
			<div className="process-grid">
				{A.mapWithIndex(
					processSteps,
					(index: number, step: TProcessStep): ReactElement => (
						<div className="process-step" key={step.title}>
							<span className="step-number">{ordinalLabel(index)}</span>
							<h3>{step.title}</h3>
							<p>{step.body}</p>
							<span className="step-outcome">{step.outcome}</span>
						</div>
					),
				)}
			</div>
		</div>
	</section>
);
