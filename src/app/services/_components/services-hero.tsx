import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { HeroCopy } from "@/components/company-page/hero-copy";
import { SERVICE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { ApproachPanel } from "./approach-panel";

export const ServicesHero: FC = (): ReactElement => (
	<section className="page-hero">
		<div className="container">
			<Breadcrumbs
				items={[{ label: SERVICE_MESSAGE.TITLE }]}
				path={ROUTE.SERVICES}
			/>
			<div className="hero-layout">
				<HeroCopy
					eyebrow={SERVICE_MESSAGE.HERO_EYEBROW}
					title={SERVICE_MESSAGE.HERO_TITLE}
					description={SERVICE_MESSAGE.HERO_DESCRIPTION}
				>
					<Link className="button button-primary" href={ROUTE.CONTACT}>
						{SERVICE_MESSAGE.DISCUSS_PROJECT} <Arrow />
					</Link>
					<Link className="text-link" href={ROUTE.WORK}>
						{SERVICE_MESSAGE.EXPLORE_WORK} <Arrow />
					</Link>
				</HeroCopy>
				<ApproachPanel />
			</div>
		</div>
	</section>
);
