import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { SectionHeading } from "@/components/section-heading";
import type { TIndustry, TIndustrySolution } from "@/content/types";
import { INDUSTRY_MESSAGE } from "@/messages";
import { INDUSTRY_SECTION_ID } from "../_constants/section-id";
import { IndustrySolutionCard } from "./industry-solution-card";

export type TIndustrySolutionsProps = {
	industry: TIndustry;
};

export const IndustrySolutions: FC<TIndustrySolutionsProps> = (
	props,
): ReactElement => (
	<section id={INDUSTRY_SECTION_ID.SOLUTIONS} className="section section-soft">
		<div className="container">
			<SectionHeading
				eyebrow={INDUSTRY_MESSAGE.SOLUTIONS_EYEBROW}
				title={INDUSTRY_MESSAGE.SOLUTIONS_TITLE}
				description={INDUSTRY_MESSAGE.SOLUTIONS_DESCRIPTION}
			/>
			<div className="grid-2">
				{A.map(
					props.industry.solutions,
					(solution: TIndustrySolution): ReactElement => (
						<IndustrySolutionCard key={solution.title} solution={solution} />
					),
				)}
			</div>
		</div>
	</section>
);
