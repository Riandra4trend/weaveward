import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import { ABOUT_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

export const AboutRelationship: FC = (): ReactElement => (
	<section className="section">
		<div className="container split-layout">
			<SectionHeading
				eyebrow={ABOUT_MESSAGE.RELATIONSHIP_EYEBROW}
				title={ABOUT_MESSAGE.RELATIONSHIP_TITLE}
				description={ABOUT_MESSAGE.RELATIONSHIP_DESCRIPTION}
			/>
			<div className="detail-card">
				<h3>{ABOUT_MESSAGE.EXPECTATIONS_TITLE}</h3>
				<ul className="plain-list">
					{A.map(
						ABOUT_MESSAGE.EXPECTATIONS,
						(expectation: string): ReactElement => (
							<li key={expectation}>{expectation}</li>
						),
					)}
				</ul>
				<Link href={ROUTE.WORK} className="text-link">
					{ABOUT_MESSAGE.EXPECTATIONS_LINK} <Arrow />
				</Link>
			</div>
		</div>
	</section>
);
