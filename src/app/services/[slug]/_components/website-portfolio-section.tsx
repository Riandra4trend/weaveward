import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import { SERVICE_SLUG, type TCaseStudy } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";
import { workServicePath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { SERVICE_SECTION_ID } from "../_constants/section-id";
import type { TPortfolioGroupView } from "../_utils/website-portfolio";
import { PortfolioCard } from "./portfolio-card";
import styles from "./portfolio.module.css";

export type TWebsitePortfolioSectionProps = {
	groups: readonly TPortfolioGroupView[];
};

export const WebsitePortfolioSection: FC<TWebsitePortfolioSectionProps> = (
	props,
): ReactElement => (
	<section
		id={SERVICE_SECTION_ID.PORTFOLIO}
		className={`section ${styles.section}`}
	>
		<div className="container">
			<div className="section-header">
				<SectionHeading
					eyebrow={SERVICE_MESSAGE.PORTFOLIO_EYEBROW}
					title={SERVICE_MESSAGE.PORTFOLIO_TITLE}
					description={SERVICE_MESSAGE.PORTFOLIO_DESCRIPTION}
				/>
			</div>
			<div className={styles.groups}>
				{A.map(
					props.groups,
					(group: TPortfolioGroupView): ReactElement => (
						<div key={group.key} className={styles.group}>
							<h3 className={styles.groupTitle}>
								{group.label}
								<span className={styles.groupCount}>
									{A.length(group.studies)}
								</span>
							</h3>
							<div className={styles.grid}>
								{A.map(
									group.studies,
									(study: TCaseStudy): ReactElement => (
										<PortfolioCard key={study.slug} study={study} />
									),
								)}
							</div>
						</div>
					),
				)}
			</div>
			<div className={styles.browse}>
				<Link
					href={workServicePath(SERVICE_SLUG.WEBSITE_DEVELOPMENT)}
					className="button button-primary"
				>
					{SERVICE_MESSAGE.PORTFOLIO_BROWSE_ALL} <Arrow />
				</Link>
			</div>
		</div>
	</section>
);
