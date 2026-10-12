import { A, type Option } from "@mobily/ts-belt";
import type { TArticle, TCaseStudy } from "@/content/types";
import {
	HOME_ARTICLE_LIMIT,
	HOME_FEATURED_WORK_SLUGS,
} from "../_constants/home";

export const selectFeaturedWork = (
	studies: readonly TCaseStudy[],
): readonly TCaseStudy[] =>
	A.filterMap(
		HOME_FEATURED_WORK_SLUGS,
		(slug: string): Option<TCaseStudy> =>
			A.find(studies, (study: TCaseStudy): boolean => study.slug === slug),
	);

export const latestArticles = (
	articles: readonly TArticle[],
): readonly TArticle[] => A.take(articles, HOME_ARTICLE_LIMIT);
