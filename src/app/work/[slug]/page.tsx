import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import type { TCaseStudyDetail } from "@/lib/case-study/types";
import {
	getCaseStudies,
	getCaseStudy,
	relatedCaseStudies,
} from "@/lib/content";
import { WORK_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { FC, ReactElement } from "react";
import { RelatedProjects } from "./_components/related-projects";
import { StudyHero } from "./_components/study-hero";
import { StudyStory } from "./_components/study-story";
import { studyMetadata } from "./_utils/study-metadata";
import { studyJsonLd } from "./_utils/study-schema";

type TSlugParam = {
	slug: string;
};

type TWorkDetailPageProps = {
	params: Promise<TSlugParam>;
};

export const dynamicParams = false;

export const generateStaticParams = async (): Promise<TSlugParam[]> => [
	...A.map(
		await getCaseStudies(),
		(study: TCaseStudyDetail): TSlugParam => ({ slug: study.slug }),
	),
];

export const generateMetadata = async (
	props: TWorkDetailPageProps,
): Promise<Metadata> => {
	const study = await getCaseStudy((await props.params).slug);
	return study === undefined ? {} : studyMetadata(study);
};

const WorkDetailPage: FC<TWorkDetailPageProps> = async (
	props,
): Promise<ReactElement> => {
	const params = await props.params;
	const study = await getCaseStudy(params.slug);
	if (!study) {
		notFound();
	}
	const related = relatedCaseStudies(study, await getCaseStudies());
	return (
		<div className="work-detail">
			<JsonLd data={studyJsonLd(study)} />
			<StudyHero study={study} />
			<StudyStory study={study} />
			{A.isNotEmpty(related) && <RelatedProjects studies={related} />}
			<CtaBand
				title={WORK_MESSAGE.DETAIL_CTA_TITLE}
				description={WORK_MESSAGE.DETAIL_CTA_DESCRIPTION}
			/>
		</div>
	);
};

export default WorkDetailPage;
