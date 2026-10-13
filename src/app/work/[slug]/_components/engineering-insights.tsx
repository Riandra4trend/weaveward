import type { TCaseStudyItem } from "@/lib/case-study/types";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { sectionNumber } from "../_utils/format";
import styles from "./engineering.module.css";
import { HtmlBlock } from "./html-block";

export type TEngineeringInsightsProps = {
	items: readonly TCaseStudyItem[];
};

export const EngineeringInsights: FC<TEngineeringInsightsProps> = (
	props,
): ReactElement => (
	<ol className={styles.insights}>
		{A.mapWithIndex(
			props.items,
			(index: number, item: TCaseStudyItem): ReactElement => (
				<li key={index} className={styles.insight}>
					<div className={styles.insightHead}>
						<span className={styles.number} aria-hidden>
							{sectionNumber(index)}
						</span>
						<h3 className={styles.insightTitle}>{item.title}</h3>
					</div>
					{!S.isEmpty(item.html) && (
						<HtmlBlock html={item.html} className={styles.insightBody} />
					)}
				</li>
			),
		)}
	</ol>
);
