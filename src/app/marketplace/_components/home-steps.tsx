import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { SectionHeading } from "@/components/section-heading";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HOME_DOM_ID, HOME_STEPS, type THomeOffer } from "../_constants/home";
import styles from "../marketplace-home.module.css";

const HOME = MARKETPLACE_MESSAGE.HOME;

export const HomeSteps: FC = (): ReactElement => (
	<section
		className={`section section-dark ${styles.steps}`}
		id={HOME_DOM_ID.STEPS}
		aria-label={HOME.STEPS_TITLE}
	>
		<div className="container">
			<SectionHeading eyebrow={HOME.STEPS_EYEBROW} title={HOME.STEPS_TITLE} />
			<ol className={styles.stepList}>
				{A.mapWithIndex(
					HOME_STEPS,
					(index: number, step: THomeOffer): ReactElement => (
						<li key={step.title} className={styles.step}>
							<span className={styles.stepNumber} aria-hidden="true">
								{index + 1}
							</span>
							<h3>{step.title}</h3>
							<p>{step.body}</p>
						</li>
					),
				)}
			</ol>
		</div>
	</section>
);
