import { CASE_STUDY_STATUS, type TCaseStudyStatus } from "@/content/types";
import type { TCaseStudySection } from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { joinHtml, splitVisible } from "../_utils/format";
import { Disclosure } from "./disclosure";
import { HtmlBlock } from "./html-block";
import styles from "./stage.module.css";

export type TStageSectionProps = {
	section: TCaseStudySection;
	status: TCaseStudyStatus;
};

type TStageLadderProps = {
	status: TCaseStudyStatus;
};

const MATURITY_ORDER: readonly TCaseStudyStatus[] = [
	CASE_STUDY_STATUS.RESEARCH,
	CASE_STUDY_STATUS.PROTOTYPE,
	CASE_STUDY_STATUS.PILOT,
	CASE_STUDY_STATUS.PRODUCTION,
];

const CURRENT_STEP = "step";

const StageLadder: FC<TStageLadderProps> = (props): ReactElement => (
	<ol className={styles.ladder} aria-label={WORK_MESSAGE.STAGE_LADDER_LABEL}>
		{A.map(
			MATURITY_ORDER,
			(stage: TCaseStudyStatus): ReactElement => (
				<li
					key={stage}
					className={stage === props.status ? styles.current : undefined}
					aria-current={stage === props.status ? CURRENT_STEP : undefined}
				>
					{stage}
				</li>
			),
		)}
	</ol>
);

export const StageSection: FC<TStageSectionProps> = (props): ReactElement => {
	const split = splitVisible(props.section);
	return (
		<div className={styles.panel}>
			<div className={styles.aside}>
				<p className={styles.badge}>
					<span className={styles.badgeDot} aria-hidden />
					{props.status}
				</p>
				<StageLadder status={props.status} />
			</div>
			<div className={styles.body}>
				{!S.isEmpty(split.visible) && <HtmlBlock html={split.visible} />}
				{A.isNotEmpty(split.hidden) && (
					<Disclosure summary={WORK_MESSAGE.STATUS_DISCLOSURE}>
						<HtmlBlock html={joinHtml(split.hidden)} />
					</Disclosure>
				)}
			</div>
		</div>
	);
};
