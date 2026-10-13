import type { TCaseStudySection } from "@/lib/case-study/types";
import { A, O, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import {
	MAX_STEP_COLUMNS,
	SECTION_NUMBER_PAD,
	SECTION_NUMBER_WIDTH,
} from "../_constants/interaction";

export type TVisibleSplit = {
	visible: string;
	hidden: readonly string[];
};

export const sectionNumber = (index: number): string =>
	String(index + 1).padStart(SECTION_NUMBER_WIDTH, SECTION_NUMBER_PAD);

export const joinHtml = (blocks: readonly string[]): string =>
	A.join(blocks, "");

const fitsOneRow = (count: number): boolean => count <= MAX_STEP_COLUMNS;

const leavesLoneLastStep = (count: number): boolean =>
	count % MAX_STEP_COLUMNS === 1;

export const stepColumns = (count: number): number =>
	match(count)
		.when(fitsOneRow, (): number => count)
		.when(leavesLoneLastStep, (): number => MAX_STEP_COLUMNS - 1)
		.otherwise((): number => MAX_STEP_COLUMNS);

export const splitVisible = (section: TCaseStudySection): TVisibleSplit => {
	const blocks = A.filter(
		[section.lead, ...section.blocks],
		(block: string): boolean => !S.isEmpty(block),
	);
	return {
		visible: O.getWithDefault(A.head(blocks), ""),
		hidden: A.drop(blocks, 1),
	};
};
