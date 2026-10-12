import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { FC, ReactElement } from "react";
import { companyPageMetadata } from "@/components/company-page/page-metadata";
import { ProblemSection } from "@/components/company-page/problem-section";
import { RelatedWorkSection } from "@/components/company-page/related-work-section";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { getIndustry, industries } from "@/content/industries";
import type { TIndustry } from "@/content/types";
import { INDUSTRY_MESSAGE } from "@/messages";
import { industryPath } from "@/shared/routes";
import { FirstConversationSection } from "./_components/first-conversation-section";
import { IndustryHero } from "./_components/industry-hero";
import { IndustrySolutions } from "./_components/industry-solutions";
import { industryCtaTitle, industryTitle } from "./_utils/industry-copy";
import { industryJsonLd } from "./_utils/industry-json-ld";
import { loadIndustryStudies } from "./_utils/industry-related";

type TSlugParam = {
	slug: string;
};

type TIndustryPageProps = {
	params: Promise<TSlugParam>;
};

export const dynamicParams = false;

export const generateStaticParams = async (): Promise<TSlugParam[]> => [
	...A.map(
		industries,
		(industry: TIndustry): TSlugParam => ({ slug: industry.slug }),
	),
];

export const generateMetadata = async (
	props: TIndustryPageProps,
): Promise<Metadata> => {
	const params = await props.params;
	const industry = getIndustry(params.slug);
	if (!industry) notFound();
	return companyPageMetadata({
		title: industryTitle(industry),
		description: industry.summary,
		path: industryPath(industry.slug),
	});
};

const IndustryPage: FC<TIndustryPageProps> = async (
	props,
): Promise<ReactElement> => {
	const params = await props.params;
	const industry = getIndustry(params.slug);
	if (!industry) notFound();
	const studies = await loadIndustryStudies(industry);
	return (
		<div className="company-page">
			<JsonLd data={industryJsonLd(industry)} />
			<IndustryHero industry={industry} />
			<ProblemSection
				eyebrow={INDUSTRY_MESSAGE.PROBLEMS_EYEBROW}
				title={INDUSTRY_MESSAGE.PROBLEMS_TITLE}
				description={INDUSTRY_MESSAGE.PROBLEMS_DESCRIPTION}
				problems={industry.problems}
			/>
			<IndustrySolutions industry={industry} />
			{A.isNotEmpty(studies) && (
				<RelatedWorkSection
					eyebrow={INDUSTRY_MESSAGE.WORK_EYEBROW}
					title={INDUSTRY_MESSAGE.WORK_TITLE}
					description={INDUSTRY_MESSAGE.WORK_DESCRIPTION}
					linkLabel={INDUSTRY_MESSAGE.WORK_LINK}
					studies={studies}
				/>
			)}
			<FirstConversationSection />
			<CtaBand
				title={industryCtaTitle(industry)}
				description={INDUSTRY_MESSAGE.DETAIL_CTA_DESCRIPTION}
			/>
		</div>
	);
};

export default IndustryPage;
