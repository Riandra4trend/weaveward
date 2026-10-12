import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { Icon } from "@/components/icon";
import type { TIndustry } from "@/content/types";
import { INDUSTRY_MESSAGE } from "@/messages";
import { industryPath } from "@/shared/routes";

export type TIndustryCardProps = {
	industry: TIndustry;
};

export const IndustryCard: FC<TIndustryCardProps> = (props): ReactElement => (
	<Link className="service-card" href={industryPath(props.industry.slug)}>
		<span className="card-icon">
			<Icon name={props.industry.icon} />
		</span>
		<h3>{props.industry.name}</h3>
		<p>{props.industry.summary}</p>
		<span className="card-footer">
			{INDUSTRY_MESSAGE.EXPLORE_SOLUTIONS} <Arrow />
		</span>
	</Link>
);
