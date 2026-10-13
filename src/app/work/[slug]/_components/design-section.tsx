import type { TDesignSwatch } from "@/content/case-study-types";
import type { TCaseStudySection } from "@/lib/case-study/types";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { joinHtml } from "../_utils/format";
import styles from "./design.module.css";
import { DesignPrinciples } from "./design-principles";
import { HtmlBlock } from "./html-block";
import { PaletteSwatches } from "./palette-swatches";

export type TDesignSectionProps = {
	section: TCaseStudySection;
	palette?: readonly TDesignSwatch[];
};

const NO_SWATCHES: readonly TDesignSwatch[] = [];

export const DesignSection: FC<TDesignSectionProps> = (props): ReactElement => {
	const section = props.section;
	const palette = props.palette ?? NO_SWATCHES;
	return (
		<div className={styles.design}>
			{!S.isEmpty(section.lead) && (
				<HtmlBlock html={section.lead} className={styles.intro} />
			)}
			{A.isNotEmpty(palette) && (
				<PaletteSwatches sectionId={section.id} swatches={palette} />
			)}
			{A.isNotEmpty(section.items) && (
				<DesignPrinciples items={section.items} />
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
