import type { TCaseStudySection } from "@/lib/case-study/types";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { joinHtml } from "../_utils/format";
import { HtmlBlock } from "./html-block";

export type TSectionProseProps = {
	section: TCaseStudySection;
};

export const SectionProse: FC<TSectionProseProps> = (props): ReactElement => (
	<HtmlBlock
		html={joinHtml(
			A.filter(
				[props.section.lead, ...props.section.blocks],
				(block: string): boolean => !S.isEmpty(block),
			),
		)}
	/>
);
