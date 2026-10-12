import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { Icon } from "@/components/icon";
import { SectionHeading } from "@/components/section-heading";
import { industries } from "@/content/industries";
import type { TIndustry } from "@/content/types";
import { HOME_MESSAGE } from "@/messages";
import { industryPath } from "@/shared/routes";

export const HomeIndustries: FC = (): ReactElement => (
	<section className="section">
		<div className="container industries-home">
			<SectionHeading
				eyebrow={HOME_MESSAGE.INDUSTRIES_EYEBROW}
				title={HOME_MESSAGE.INDUSTRIES_TITLE}
				description={HOME_MESSAGE.INDUSTRIES_DESCRIPTION}
			/>
			<div className="industry-list">
				{A.map(
					industries,
					(industry: TIndustry): ReactElement => (
						<Link href={industryPath(industry.slug)} key={industry.slug}>
							<Icon name={industry.icon} />
							<span>{industry.name}</span>
							<Arrow />
						</Link>
					),
				)}
			</div>
		</div>
	</section>
);
