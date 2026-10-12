import type { TCaseStudyItem } from "@/lib/case-study/types";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { sectionNumber } from "../_utils/format";
import styles from "./capabilities.module.css";
import { HtmlBlock } from "./html-block";

export type TCapabilityAccordionProps = {
	items: readonly TCaseStudyItem[];
};

export const CapabilityAccordion: FC<TCapabilityAccordionProps> = (
	props,
): ReactElement => (
	<div className={styles.accordion}>
		{A.mapWithIndex(
			props.items,
			(index: number, item: TCaseStudyItem): ReactElement => (
				<details
					key={item.title}
					className={styles.accordionItem}
					open={index === 0}
				>
					<summary className={styles.accordionSummary}>
						<span className={styles.number} aria-hidden>
							{sectionNumber(index)}
						</span>
						<span className={styles.accordionTitle}>{item.title}</span>
						<span className={styles.chevron} aria-hidden />
					</summary>
					<HtmlBlock html={item.html} className={styles.accordionBody} />
				</details>
			),
		)}
	</div>
);
