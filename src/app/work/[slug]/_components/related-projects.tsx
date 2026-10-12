import { Arrow } from "@/components/arrow";
import { Eyebrow } from "@/components/eyebrow";
import { WorkCard } from "@/components/work-card";
import type { TCaseStudy } from "@/content/types";
import { WORK_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import styles from "./related.module.css";

export type TRelatedProjectsProps = {
	studies: readonly TCaseStudy[];
};

export const RelatedProjects: FC<TRelatedProjectsProps> = (
	props,
): ReactElement => (
	<section className="section section-soft">
		<div className="container">
			<div className={styles.header}>
				<div>
					<Eyebrow>{WORK_MESSAGE.RELATED_EYEBROW}</Eyebrow>
					<h2>{WORK_MESSAGE.RELATED_TITLE}</h2>
				</div>
				<Link href={ROUTE.WORK} className="text-link">
					{WORK_MESSAGE.RELATED_LINK} <Arrow />
				</Link>
			</div>
			<div className="grid-2">
				{A.map(
					props.studies,
					(study: TCaseStudy): ReactElement => (
						<WorkCard key={study.slug} study={study} />
					),
				)}
			</div>
		</div>
	</section>
);
