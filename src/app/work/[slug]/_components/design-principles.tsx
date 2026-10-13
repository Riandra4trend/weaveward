import type { TCaseStudyItem } from "@/lib/case-study/types";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import styles from "./design.module.css";
import { HtmlBlock } from "./html-block";

export type TDesignPrinciplesProps = {
	items: readonly TCaseStudyItem[];
};

export const DesignPrinciples: FC<TDesignPrinciplesProps> = (
	props,
): ReactElement => (
	<ul className={styles.principles}>
		{A.mapWithIndex(
			props.items,
			(index: number, item: TCaseStudyItem): ReactElement => (
				<li key={index} className={styles.principle}>
					<h3 className={styles.principleTitle}>{item.title}</h3>
					{!S.isEmpty(item.html) && (
						<HtmlBlock html={item.html} className={styles.principleBody} />
					)}
				</li>
			),
		)}
	</ul>
);
