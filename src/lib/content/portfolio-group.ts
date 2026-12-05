import {
	PORTFOLIO_GROUPS,
	type TPortfolioGroup,
} from "@/content/case-study-types";
import { A, O } from "@mobily/ts-belt";
import { text } from "./fields";

export const portfolioGroup = (value: unknown): TPortfolioGroup | undefined =>
	O.toUndefined(
		A.find(
			PORTFOLIO_GROUPS,
			(group: TPortfolioGroup): boolean => group === text(value),
		),
	);
