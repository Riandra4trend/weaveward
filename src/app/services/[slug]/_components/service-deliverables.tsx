import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { Icon } from "@/components/icon";
import { SectionHeading } from "@/components/section-heading";
import type { TService, TTitledText } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";
import { SERVICE_SECTION_ID } from "../_constants/section-id";

export type TServiceDeliverablesProps = {
	service: TService;
};

export const ServiceDeliverables: FC<TServiceDeliverablesProps> = (
	props,
): ReactElement => (
	<section
		id={SERVICE_SECTION_ID.WHAT_WE_BUILD}
		className="section section-soft"
	>
		<div className="container">
			<SectionHeading
				eyebrow={SERVICE_MESSAGE.DELIVERABLES_EYEBROW}
				title={SERVICE_MESSAGE.DELIVERABLES_TITLE}
				description={SERVICE_MESSAGE.DELIVERABLES_DESCRIPTION}
			/>
			<div className="grid-2">
				{A.map(
					props.service.deliverables,
					(deliverable: TTitledText): ReactElement => (
						<div className="detail-card" key={deliverable.title}>
							<span className="card-icon">
								<Icon name={props.service.icon} />
							</span>
							<h3>{deliverable.title}</h3>
							<p>{deliverable.body}</p>
						</div>
					),
				)}
			</div>
		</div>
	</section>
);
