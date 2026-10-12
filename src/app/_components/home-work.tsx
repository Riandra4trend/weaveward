import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import { WorkCard } from "@/components/work-card";
import type { TCaseStudy } from "@/content/types";
import { HOME_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { HOME_SECTION_ID } from "../_constants/home";

export type THomeWorkProps = {
	studies: readonly TCaseStudy[];
};

export const HomeWork: FC<THomeWorkProps> = (props): ReactElement => (
	<section className="section section-soft" id={HOME_SECTION_ID.WORK}>
		<div className="container">
			<div className="section-top">
				<SectionHeading
					eyebrow={HOME_MESSAGE.WORK_EYEBROW}
					title={HOME_MESSAGE.WORK_TITLE}
					description={HOME_MESSAGE.WORK_DESCRIPTION}
				/>
				<Link href={ROUTE.WORK} className="text-link">
					{HOME_MESSAGE.WORK_LINK} <Arrow />
				</Link>
			</div>
			<div className="grid-3 work-grid">
				{A.map(
					props.studies,
					(study: TCaseStudy): ReactElement => (
						<WorkCard study={study} key={study.slug} />
					),
				)}
			</div>
		</div>
	</section>
);
