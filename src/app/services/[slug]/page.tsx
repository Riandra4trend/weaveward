import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { companyPageMetadata } from "@/components/company-page/page-metadata";
import { ProblemSection } from "@/components/company-page/problem-section";
import { RelatedWorkSection } from "@/components/company-page/related-work-section";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { getService, services } from "@/content/services";
import type { TService } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";
import { servicePath } from "@/shared/routes";
import { ProcessSection } from "../_components/process-section";
import { RelatedArticlesSection } from "./_components/related-articles-section";
import { ServiceDeliverables } from "./_components/service-deliverables";
import { ServiceFaq } from "./_components/service-faq";
import { ServiceHero } from "./_components/service-hero";
import { ServiceStack } from "./_components/service-stack";
import { WebsitePortfolioSection } from "./_components/website-portfolio-section";
import { serviceCtaDescription } from "./_utils/service-copy";
import { serviceJsonLd } from "./_utils/service-json-ld";
import { loadServiceRelated } from "./_utils/service-related";

type TSlugParam = {
	slug: string;
};

type TServicePageProps = {
	params: Promise<TSlugParam>;
};

export const dynamicParams = false;

export const generateStaticParams = async (): Promise<TSlugParam[]> => [
	...A.map(
		services,
		(service: TService): TSlugParam => ({ slug: service.slug }),
	),
];

export const generateMetadata = async (
	props: TServicePageProps,
): Promise<Metadata> => {
	const params = await props.params;
	const service = getService(params.slug);
	if (!service) notFound();
	return companyPageMetadata({
		title: service.name,
		description: service.summary,
		path: servicePath(service.slug),
	});
};

const ServicePage: FC<TServicePageProps> = async (
	props,
): Promise<ReactElement> => {
	await connection();
	const params = await props.params;
	const service = getService(params.slug);
	if (!service) notFound();
	const related = await loadServiceRelated(service);
	return (
		<div className="company-page">
			<JsonLd data={serviceJsonLd(service)} />
			<ServiceHero
				service={service}
				hasPortfolio={A.isNotEmpty(related.portfolio)}
			/>
			<ProblemSection
				eyebrow={SERVICE_MESSAGE.PROBLEMS_EYEBROW}
				title={SERVICE_MESSAGE.PROBLEMS_TITLE}
				description={SERVICE_MESSAGE.PROBLEMS_DESCRIPTION}
				problems={service.problems}
			/>
			<ServiceDeliverables service={service} />
			<ServiceStack service={service} industries={related.industries} />
			<ProcessSection
				className="section-dark"
				eyebrow={SERVICE_MESSAGE.PROCESS_EYEBROW}
				title={SERVICE_MESSAGE.DETAIL_PROCESS_TITLE}
				description={SERVICE_MESSAGE.DETAIL_PROCESS_DESCRIPTION}
			/>
			{A.isNotEmpty(related.portfolio) && (
				<WebsitePortfolioSection groups={related.portfolio} />
			)}
			{A.isEmpty(related.portfolio) && A.isNotEmpty(related.studies) && (
				<RelatedWorkSection
					eyebrow={SERVICE_MESSAGE.WORK_EYEBROW}
					title={SERVICE_MESSAGE.WORK_TITLE}
					description={SERVICE_MESSAGE.WORK_DESCRIPTION}
					linkLabel={SERVICE_MESSAGE.WORK_LINK}
					studies={related.studies}
				/>
			)}
			<ServiceFaq faqs={service.faqs} />
			{A.isNotEmpty(related.articles) && (
				<RelatedArticlesSection articles={related.articles} />
			)}
			<CtaBand
				title={SERVICE_MESSAGE.DETAIL_CTA_TITLE}
				description={serviceCtaDescription(service)}
			/>
		</div>
	);
};

export default ServicePage;
