import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import type { TIndustry, TService, TTechGroup } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";
import { industryPath } from "@/shared/routes";

export type TServiceStackProps = {
	service: TService;
	industries: readonly TIndustry[];
};

export const ServiceStack: FC<TServiceStackProps> = (props): ReactElement => (
	<section className="section">
		<div className="container">
			<SectionHeading
				eyebrow={SERVICE_MESSAGE.STACK_EYEBROW}
				title={SERVICE_MESSAGE.STACK_TITLE}
				description={SERVICE_MESSAGE.STACK_DESCRIPTION}
			/>
			<div className="grid-3">
				{A.map(
					props.service.stack,
					(group: TTechGroup): ReactElement => (
						<div className="detail-card tech-group" key={group.group}>
							<h3>{group.group}</h3>
							<div className="stack-tags">
								{A.map(
									group.items,
									(item: string): ReactElement => (
										<span key={item}>{item}</span>
									),
								)}
							</div>
						</div>
					),
				)}
			</div>
			<div className="industry-chips">
				<span className="muted">{SERVICE_MESSAGE.APPLIED_ACROSS}</span>
				{A.map(
					props.industries,
					(industry: TIndustry): ReactElement => (
						<Link href={industryPath(industry.slug)} key={industry.slug}>
							{industry.name}
							<Arrow />
						</Link>
					),
				)}
			</div>
		</div>
	</section>
);
