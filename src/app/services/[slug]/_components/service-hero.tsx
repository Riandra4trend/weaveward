import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { HeroCopy } from "@/components/company-page/hero-copy";
import type { TService } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";
import { anchorPath, ROUTE, servicePath } from "@/shared/routes";
import { SERVICE_SECTION_ID } from "../_constants/section-id";
import { serviceContactHref } from "../_utils/service-copy";
import { ServiceHeroPanel } from "./service-hero-panel";

export type TServiceHeroProps = {
	service: TService;
	hasPortfolio: boolean;
};

export const ServiceHero: FC<TServiceHeroProps> = (props): ReactElement => (
	<section className="page-hero">
		<div className="container">
			<Breadcrumbs
				items={[
					{ label: SERVICE_MESSAGE.TITLE, href: ROUTE.SERVICES },
					{ label: props.service.name },
				]}
				path={servicePath(props.service.slug)}
			/>
			<div className="hero-layout">
				<HeroCopy
					eyebrow={props.service.name}
					title={props.service.headline}
					description={props.service.intro}
				>
					<Link
						href={serviceContactHref(props.service)}
						className="button button-primary"
					>
						{SERVICE_MESSAGE.DISCUSS_PROJECT} <Arrow />
					</Link>
					{props.hasPortfolio && (
						<a
							href={anchorPath(SERVICE_SECTION_ID.PORTFOLIO)}
							className="button button-secondary"
						>
							{SERVICE_MESSAGE.SEE_PORTFOLIO}
						</a>
					)}
					<Link
						href={anchorPath(SERVICE_SECTION_ID.WHAT_WE_BUILD)}
						className="text-link"
					>
						{SERVICE_MESSAGE.SEE_WHAT_WE_BUILD} <Arrow />
					</Link>
				</HeroCopy>
				<ServiceHeroPanel service={props.service} />
			</div>
		</div>
	</section>
);
