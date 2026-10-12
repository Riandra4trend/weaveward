import type { TCaseStudySection } from "@/lib/case-study/types";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { joinHtml } from "../_utils/format";
import styles from "./challenge.module.css";
import { HtmlBlock } from "./html-block";
import { SectionProse } from "./section-prose";

export type TChallengeSectionProps = {
	section: TCaseStudySection;
};

export const ChallengeSection: FC<TChallengeSectionProps> = (
	props,
): ReactElement => {
	const statement = props.section.statement;
	if (statement === undefined) {
		return <SectionProse section={props.section} />;
	}
	return (
		<div className={styles.challenge}>
			<p className={styles.statement}>{statement.first}</p>
			<div className={styles.supporting}>
				{!S.isEmpty(statement.rest) && (
					<p className={styles.rest}>{statement.rest}</p>
				)}
				{A.isNotEmpty(props.section.blocks) && (
					<HtmlBlock html={joinHtml(props.section.blocks)} />
				)}
			</div>
		</div>
	);
};
