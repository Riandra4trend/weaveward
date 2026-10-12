import { WORK_MESSAGE } from "@/messages";
import { anchorPath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { sectionNumber } from "../_utils/format";
import type { TStudyNavItem } from "../_utils/navigation";
import styles from "./story.module.css";
import { TechChips } from "./tech-chips";

export type TStudySidebarProps = {
	items: readonly TStudyNavItem[];
	stack: readonly string[];
};

export const StudySidebar: FC<TStudySidebarProps> = (props): ReactElement => (
	<aside className={styles.sidebar} aria-label={WORK_MESSAGE.SIDEBAR_LABEL}>
		<div className={styles.contents}>
			<h2 className={styles.sidebarTitle}>{WORK_MESSAGE.SIDEBAR_CONTENTS}</h2>
			<ol className={styles.toc}>
				{A.mapWithIndex(
					props.items,
					(index: number, item: TStudyNavItem): ReactElement => (
						<li key={item.id}>
							<a href={anchorPath(item.id)}>
								<span className={styles.tocNumber} aria-hidden>
									{sectionNumber(index)}
								</span>
								{item.title}
							</a>
						</li>
					),
				)}
			</ol>
		</div>
		{A.isNotEmpty(props.stack) && (
			<div className={styles.stack}>
				<h2 className={styles.sidebarTitle}>{WORK_MESSAGE.SIDEBAR_STACK}</h2>
				<TechChips items={props.stack} />
			</div>
		)}
	</aside>
);
