import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { ordinalLabel } from "@/components/company-page/ordinal-label";
import { Icon } from "@/components/icon";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/content/services";
import type { TService } from "@/content/types";
import { HOME_MESSAGE } from "@/messages";
import { ROUTE, servicePath } from "@/shared/routes";
import { HOME_SECTION_ID } from "../_constants/home";

const ServicePrompt: FC = (): ReactElement => (
	<div className="service-prompt">
		<span className="eyebrow">{HOME_MESSAGE.SERVICE_PROMPT_EYEBROW}</span>
		<h3>{HOME_MESSAGE.SERVICE_PROMPT_TITLE}</h3>
		<p>{HOME_MESSAGE.SERVICE_PROMPT_DESCRIPTION}</p>
		<Link href={ROUTE.CONTACT} className="text-link">
			{HOME_MESSAGE.SERVICE_PROMPT_LINK} <Arrow />
		</Link>
	</div>
);

export const HomeServices: FC = (): ReactElement => (
	<section className="section" id={HOME_SECTION_ID.SERVICES}>
		<div className="container">
			<div className="section-top">
				<SectionHeading
					eyebrow={HOME_MESSAGE.SERVICES_EYEBROW}
					title={HOME_MESSAGE.SERVICES_TITLE}
					description={HOME_MESSAGE.SERVICES_DESCRIPTION}
				/>
				<Link href={ROUTE.SERVICES} className="text-link">
					{HOME_MESSAGE.SERVICES_LINK} <Arrow />
				</Link>
			</div>
			<div className="services-grid">
				{A.mapWithIndex(
					services,
					(index: number, service: TService): ReactElement => (
						<Link
							href={servicePath(service.slug)}
							className="service-card"
							key={service.slug}
						>
							<div className="card-top">
								<Icon name={service.icon} />
								<span className="card-number">{ordinalLabel(index)}</span>
							</div>
							<h3>{service.name}</h3>
							<p>{service.summary}</p>
							<span className="card-link">
								{HOME_MESSAGE.SERVICE_CARD_LINK} <Arrow />
							</span>
						</Link>
					),
				)}
				<ServicePrompt />
			</div>
		</div>
	</section>
);
