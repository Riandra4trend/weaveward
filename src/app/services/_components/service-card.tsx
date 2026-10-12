import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { ordinalLabel } from "@/components/company-page/ordinal-label";
import { Icon } from "@/components/icon";
import type { TService } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";
import { servicePath } from "@/shared/routes";

export type TServiceCardProps = {
	service: TService;
	index: number;
};

export const ServiceCard: FC<TServiceCardProps> = (props): ReactElement => (
	<Link className="service-card" href={servicePath(props.service.slug)}>
		<div className="card-top">
			<span className="card-icon">
				<Icon name={props.service.icon} />
			</span>
			<span className="number-label">{ordinalLabel(props.index)}</span>
		</div>
		<h3>{props.service.name}</h3>
		<p>{props.service.summary}</p>
		<span className="card-footer">
			{SERVICE_MESSAGE.EXPLORE_SERVICE} <Arrow />
		</span>
	</Link>
);
