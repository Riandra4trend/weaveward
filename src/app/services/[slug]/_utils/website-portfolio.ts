import {
	PORTFOLIO_GROUPS,
	type TPortfolioGroup,
} from "@/content/case-study-types";
import { SERVICE_SLUG, type TCaseStudy } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import {
	PORTFOLIO_GROUP_LABEL,
	PORTFOLIO_OTHER_GROUP,
} from "../_constants/portfolio-groups";

export type TPortfolioGroupView = {
	key: string;
	label: string;
	studies: readonly TCaseStudy[];
};

export const websitePortfolio = (
	studies: readonly TCaseStudy[],
): readonly TPortfolioGroupView[] => {
	const websites = A.filter(studies, (study: TCaseStudy): boolean =>
		A.includes(study.services, SERVICE_SLUG.WEBSITE_DEVELOPMENT),
	);
	const grouped = A.map(
		PORTFOLIO_GROUPS,
		(group: TPortfolioGroup): TPortfolioGroupView => ({
			key: group,
			label: PORTFOLIO_GROUP_LABEL[group],
			studies: A.filter(
				websites,
				(study: TCaseStudy): boolean => study.portfolioGroup === group,
			),
		}),
	);
	const other: TPortfolioGroupView = {
		key: PORTFOLIO_OTHER_GROUP,
		label: SERVICE_MESSAGE.PORTFOLIO_GROUP_OTHER,
		studies: A.filter(
			websites,
			(study: TCaseStudy): boolean => study.portfolioGroup === undefined,
		),
	};
	return A.filter([...grouped, other], (group: TPortfolioGroupView): boolean =>
		A.isNotEmpty(group.studies),
	);
};
