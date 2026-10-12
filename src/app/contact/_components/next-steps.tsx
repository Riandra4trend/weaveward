import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { CONTACT_MESSAGE } from "@/messages";
import { NEXT_STEPS, type TNextStep } from "../_constants/next-steps";
import { stepNumber } from "../_utils/step-number";
import styles from "../contact.module.css";

export const NextSteps: FC = (): ReactElement => (
	<div className={styles.nextSteps}>
		<p className="eyebrow">{CONTACT_MESSAGE.NEXT_STEPS_EYEBROW}</p>
		<ol>
			{A.mapWithIndex(
				NEXT_STEPS,
				(index: number, step: TNextStep): ReactElement => (
					<li key={step.title}>
						<span>{stepNumber(index)}</span>
						<div>
							<h3>{step.title}</h3>
							<p>{step.body}</p>
						</div>
					</li>
				),
			)}
		</ol>
	</div>
);
