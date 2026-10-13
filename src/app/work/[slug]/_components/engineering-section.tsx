import type { TStackLayers } from "@/content/case-study-types";
import { stackLayerRows } from "@/lib/case-study/layer-rows";
import type { TCaseStudySection } from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { joinHtml } from "../_utils/format";
import styles from "./engineering.module.css";
import { EngineeringInsights } from "./engineering-insights";
import { HtmlBlock } from "./html-block";
import { StackLayersPanel } from "./stack-layers-panel";

export type TEngineeringSectionProps = {
	section: TCaseStudySection;
	layers?: TStackLayers;
};

export const EngineeringSection: FC<TEngineeringSectionProps> = (
	props,
): ReactElement => {
	const section = props.section;
	const rows = stackLayerRows(props.layers);
	return (
		<div className={styles.engineering}>
			{!S.isEmpty(section.lead) && (
				<HtmlBlock html={section.lead} className={styles.intro} />
			)}
			{A.isNotEmpty(rows) && (
				<StackLayersPanel
					title={WORK_MESSAGE.ENGINEERING_STACK_TITLE}
					rows={rows}
				/>
			)}
			{A.isNotEmpty(section.items) && (
				<EngineeringInsights items={section.items} />
			)}
			{A.isNotEmpty(section.blocks) && (
				<HtmlBlock
					html={joinHtml(section.blocks)}
					className={A.isEmpty(section.items) ? undefined : styles.note}
				/>
			)}
		</div>
	);
};
