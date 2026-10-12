import type { TCaseStudySection } from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { joinHtml, splitVisible } from "../_utils/format";
import { Disclosure } from "./disclosure";
import { HtmlBlock } from "./html-block";
import styles from "./insight.module.css";

export type TInsightSectionProps = {
	section: TCaseStudySection;
};

export const InsightSection: FC<TInsightSectionProps> = (
	props,
): ReactElement => {
	const split = splitVisible(props.section);
	return (
		<div className={styles.insight}>
			{!S.isEmpty(split.visible) && <HtmlBlock html={split.visible} />}
			{A.isNotEmpty(split.hidden) && (
				<Disclosure summary={WORK_MESSAGE.INSIGHT_DISCLOSURE}>
					<HtmlBlock html={joinHtml(split.hidden)} />
				</Disclosure>
			)}
		</div>
	);
};
