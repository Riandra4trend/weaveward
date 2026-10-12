import type { TCaseStudySection } from "@/lib/case-study/types";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { joinHtml } from "../_utils/format";
import styles from "./capabilities.module.css";
import { CapabilityAccordion } from "./capability-accordion";
import { CapabilityTabs } from "./capability-tabs";
import { HtmlBlock } from "./html-block";
import { SectionProse } from "./section-prose";

export type TBuiltSectionProps = {
	section: TCaseStudySection;
};

export const BuiltSection: FC<TBuiltSectionProps> = (props): ReactElement => {
	const section = props.section;
	if (A.isEmpty(section.items)) {
		return <SectionProse section={section} />;
	}
	return (
		<div className={styles.built}>
			{!S.isEmpty(section.lead) && (
				<HtmlBlock html={section.lead} className={styles.intro} />
			)}
			<CapabilityTabs sectionId={section.id} items={section.items} />
			<CapabilityAccordion items={section.items} />
			{A.isNotEmpty(section.blocks) && (
				<HtmlBlock html={joinHtml(section.blocks)} className={styles.note} />
			)}
		</div>
	);
};
