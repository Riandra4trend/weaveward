import { A, pipe } from "@mobily/ts-belt";
import { industries } from "@/content/industries";
import type {
	TArticle,
	TCaseStudy,
	TIndustry,
	TService,
} from "@/content/types";
import { getArticles, getCaseStudies } from "@/lib/content";

const STUDY_LIMIT = 3;
const ARTICLE_LIMIT = 6;

export type TServiceRelated = {
	studies: readonly TCaseStudy[];
	articles: readonly TArticle[];
	industries: readonly TIndustry[];
};

export const loadServiceRelated = async (
	service: TService,
): Promise<TServiceRelated> => {
	const [studies, articles] = await Promise.all([
		getCaseStudies(),
		getArticles(),
	]);
	return {
		studies: pipe(
			studies,
			A.filter((study: TCaseStudy): boolean =>
				A.includes(study.services, service.slug),
			),
			A.take(STUDY_LIMIT),
		),
		articles: pipe(
			articles,
			A.filter(
				(article: TArticle): boolean => article.service === service.slug,
			),
			A.take(ARTICLE_LIMIT),
		),
		industries: A.filter(industries, (industry: TIndustry): boolean =>
			A.includes(service.industries, industry.slug),
		),
	};
};
