import type { TResult } from "@/content/types";
import type {
	TCaseStudyDetail,
	TCaseStudySection,
} from "@/lib/case-study/types";
import { A, O } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import {
	DISCOVERY_SECTION_ID,
	GALLERY_SECTION_ID,
	PAGE_DESIGNS_SECTION_ID,
	PROJECT_STORY_ID,
} from "../_constants/ids";
import {
	hasDiscovery,
	studyNavItems,
	type TStudyNavItem,
} from "../_utils/navigation";
import { isNonEmptyViews, pageDesignViews } from "../_utils/page-designs";
import { DiscoverySection } from "./discovery-section";
import { PageDesignsSection } from "./page-designs-section";
import { SectionBody } from "./section-body";
import { SectionNav } from "./section-nav";
import { StudyGallery } from "./study-gallery";
import { StudySection } from "./study-section";
import { StudySidebar } from "./study-sidebar";
import styles from "./story.module.css";

export type TStudyStoryProps = {
	study: TCaseStudyDetail;
};

const positionOf = (items: readonly TStudyNavItem[], id: string): number =>
	O.getWithDefault(
		A.getIndexBy(items, (item: TStudyNavItem): boolean => item.id === id),
		0,
	);

const StudyResults: FC<TStudyStoryProps> = (props): ReactElement => (
	<div className={styles.results}>
		{A.mapWithIndex(
			props.study.results,
			(index: number, result: TResult): ReactElement => (
				<div className={styles.result} key={index}>
					<strong>{result.value}</strong>
					<p>{result.label}</p>
				</div>
			),
		)}
	</div>
);

export const StudyStory: FC<TStudyStoryProps> = (props): ReactElement => {
	const study = props.study;
	const navItems = studyNavItems(study);
	const designs = pageDesignViews(study);
	return (
		<section id={PROJECT_STORY_ID} className="section">
			<div className="container">
				{A.isNotEmpty(study.results) && <StudyResults study={study} />}
				<SectionNav items={navItems} />
				<div className={styles.layout}>
					<div className={styles.main}>
						{A.map(
							study.sections,
							(section: TCaseStudySection): ReactElement => (
								<StudySection
									key={section.id}
									section={section}
									position={positionOf(navItems, section.id)}
								>
									<SectionBody section={section} study={study} />
								</StudySection>
							),
						)}
						{isNonEmptyViews(designs) && (
							<PageDesignsSection
								designs={designs}
								position={positionOf(navItems, PAGE_DESIGNS_SECTION_ID)}
							/>
						)}
						{hasDiscovery(study) && (
							<DiscoverySection
								study={study}
								position={positionOf(navItems, DISCOVERY_SECTION_ID)}
							/>
						)}
						{A.isNotEmpty(study.gallery) && (
							<StudyGallery
								study={study}
								position={positionOf(navItems, GALLERY_SECTION_ID)}
							/>
						)}
					</div>
					<StudySidebar items={navItems} stack={study.stack} />
				</div>
			</div>
		</section>
	);
};
