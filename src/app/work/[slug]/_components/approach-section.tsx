import type { TCaseStudySection, TCaseStudyStep } from "@/lib/case-study/types";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { stepBodyId } from "../_constants/ids";
import { MAX_STEP_COLUMNS } from "../_constants/interaction";
import { joinHtml, sectionNumber } from "../_utils/format";
import styles from "./approach.module.css";
import { HtmlBlock } from "./html-block";
import { SectionProse } from "./section-prose";
import { StepBody } from "./step-body";

export type TApproachSectionProps = {
	section: TCaseStudySection;
};

export const ApproachSection: FC<TApproachSectionProps> = (
	props,
): ReactElement => {
	const section = props.section;
	if (A.isEmpty(section.steps)) {
		return <SectionProse section={section} />;
	}
	const intro = A.filter(
		[section.lead, ...section.blocks],
		(block: string): boolean => !S.isEmpty(block),
	);
	return (
		<div className={styles.approach}>
			{A.isNotEmpty(intro) && (
				<HtmlBlock html={joinHtml(intro)} className={styles.intro} />
			)}
			<ol
				className={styles.steps}
				data-count={Math.min(A.length(section.steps), MAX_STEP_COLUMNS)}
			>
				{A.mapWithIndex(
					section.steps,
					(index: number, step: TCaseStudyStep): ReactElement => (
						<li key={step.id} className={styles.step}>
							<span className={styles.stepNumber} aria-hidden>
								{sectionNumber(index)}
							</span>
							<h3 id={step.id} className={styles.stepTitle}>
								{step.title}
							</h3>
							<StepBody id={stepBodyId(step.id)} html={step.html} />
						</li>
					),
				)}
			</ol>
		</div>
	);
};
