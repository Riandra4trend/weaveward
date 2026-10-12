import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { Eyebrow } from "@/components/eyebrow";
import { JsonLd } from "@/components/json-ld";
import { WorkCard } from "@/components/work-card";
import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { distinctServiceCount, getCaseStudies } from "@/lib/content";
import { pageAlternates } from "@/lib/seo/alternates";
import { workJsonLd } from "@/lib/seo/schema/pages";
import { WORK_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { WorkBrowser } from "./_components/work-browser";
import type { TWorkBrowserItem } from "./_hooks/use-work-filters";
import styles from "./work.module.css";

export const metadata: Metadata = {
	title: WORK_MESSAGE.META_TITLE,
	description: WORK_MESSAGE.META_DESCRIPTION,
	alternates: pageAlternates(ROUTE.WORK),
};

const browserItem = (study: TCaseStudyDetail): TWorkBrowserItem => ({
	slug: study.slug,
	services: study.services,
	status: study.status,
	card: <WorkCard study={study} headingLevel={2} />,
});

const WorkPage: FC = async (): Promise<ReactElement> => {
	const studies = await getCaseStudies();
	return (
		<>
			<JsonLd data={workJsonLd(studies)} />
			<section className="page-hero">
				<div className="container">
					<Breadcrumbs
						items={[{ label: WORK_MESSAGE.BREADCRUMB }]}
						path={ROUTE.WORK}
					/>
					<div className={styles.intro}>
						<Eyebrow>{WORK_MESSAGE.INDEX_EYEBROW}</Eyebrow>
						<h1>{WORK_MESSAGE.INDEX_TITLE}</h1>
						<p>{WORK_MESSAGE.INDEX_INTRO}</p>
					</div>
					<div className={styles.countLine}>
						<span>
							<strong>{A.length(studies)}</strong> {WORK_MESSAGE.COUNT_STUDIES}
						</span>
						<span>
							<strong>{distinctServiceCount(studies)}</strong>{" "}
							{WORK_MESSAGE.COUNT_CAPABILITIES}
						</span>
						<span>{WORK_MESSAGE.COUNT_PURPOSE}</span>
					</div>
				</div>
			</section>
			<section className="section">
				<div className="container">
					<WorkBrowser items={A.map(studies, browserItem)} />
					<p className={styles.disclosure}>
						<strong>{WORK_MESSAGE.DISCLOSURE_TITLE}</strong>{" "}
						{WORK_MESSAGE.DISCLOSURE_BODY}
					</p>
				</div>
			</section>
			<CtaBand
				title={WORK_MESSAGE.INDEX_CTA_TITLE}
				description={WORK_MESSAGE.INDEX_CTA_DESCRIPTION}
			/>
		</>
	);
};

export default WorkPage;
