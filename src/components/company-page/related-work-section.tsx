import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import { WorkCard } from "@/components/work-card";
import type { TCaseStudy } from "@/content/types";
import { ROUTE } from "@/shared/routes";

export type TRelatedWorkSectionProps = {
	eyebrow: string;
	title: string;
	description: string;
	linkLabel: string;
	studies: readonly TCaseStudy[];
};

export const RelatedWorkSection: FC<TRelatedWorkSectionProps> = (
	props,
): ReactElement => (
	<section className="section">
		<div className="container">
			<div className="section-header">
				<SectionHeading
					eyebrow={props.eyebrow}
					title={props.title}
					description={props.description}
				/>
				<Link href={ROUTE.WORK} className="text-link">
					{props.linkLabel} <Arrow />
				</Link>
			</div>
			<div className="grid-3">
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
