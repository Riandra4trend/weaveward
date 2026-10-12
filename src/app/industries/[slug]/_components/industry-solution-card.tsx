import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { Icon } from "@/components/icon";
import { SERVICE_BY_SLUG } from "@/content/services";
import type { TIndustrySolution } from "@/content/types";
import { servicePath } from "@/shared/routes";

export type TIndustrySolutionCardProps = {
	solution: TIndustrySolution;
};

export const IndustrySolutionCard: FC<TIndustrySolutionCardProps> = (
	props,
): ReactElement => (
	<div className="detail-card">
		<span className="card-icon">
			<Icon name={SERVICE_BY_SLUG[props.solution.service].icon} />
		</span>
		<h3>{props.solution.title}</h3>
		<p>{props.solution.body}</p>
		<Link className="text-link" href={servicePath(props.solution.service)}>
			{SERVICE_BY_SLUG[props.solution.service].name}
			<Arrow />
		</Link>
	</div>
);
