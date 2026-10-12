"use client";

import type { TCaseStudyItem } from "@/lib/case-study/types";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { headingId, panelId, tabId } from "../_constants/ids";
import { useCapabilityTabs } from "../_hooks/use-capability-tabs";
import { sectionNumber } from "../_utils/format";
import styles from "./capabilities.module.css";
import { HtmlBlock } from "./html-block";

export type TCapabilityTabsProps = {
	sectionId: string;
	items: readonly TCaseStudyItem[];
};

const VERTICAL = "vertical";

export const CapabilityTabs: FC<TCapabilityTabsProps> = (
	props,
): ReactElement => {
	const tabs = useCapabilityTabs(A.length(props.items));
	return (
		<div className={styles.explorer}>
			<div
				role="tablist"
				aria-orientation={VERTICAL}
				aria-labelledby={headingId(props.sectionId)}
				className={styles.tabList}
				onKeyDown={tabs.onKeyDown}
			>
				{A.mapWithIndex(
					props.items,
					(index: number, item: TCaseStudyItem): ReactElement => (
						<button
							key={tabId(props.sectionId, index)}
							ref={tabs.register(index)}
							type="button"
							role="tab"
							id={tabId(props.sectionId, index)}
							aria-selected={tabs.selected === index}
							aria-controls={panelId(props.sectionId, index)}
							tabIndex={tabs.selected === index ? 0 : -1}
							className={styles.tab}
							onClick={(): void => tabs.select(index)}
						>
							<span className={styles.number} aria-hidden>
								{sectionNumber(index)}
							</span>
							<span className={styles.tabTitle}>{item.title}</span>
						</button>
					),
				)}
			</div>
			<div className={styles.panels}>
				{A.mapWithIndex(
					props.items,
					(index: number, item: TCaseStudyItem): ReactElement => (
						<div
							key={panelId(props.sectionId, index)}
							role="tabpanel"
							id={panelId(props.sectionId, index)}
							aria-labelledby={tabId(props.sectionId, index)}
							// biome-ignore lint/a11y/noNoninteractiveTabindex: the WAI-ARIA tabs pattern makes each tab panel focusable so keyboard users can reach panel text that holds no link
							tabIndex={0}
							hidden={tabs.selected !== index}
							className={styles.panel}
						>
							<span className={styles.panelNumber} aria-hidden>
								{sectionNumber(index)}
							</span>
							<h3 className={styles.panelTitle}>{item.title}</h3>
							<HtmlBlock html={item.html} />
						</div>
					),
				)}
			</div>
		</div>
	);
};
