import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { HeroCopy } from "@/components/company-page/hero-copy";
import { INDUSTRY_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

export const IndustriesHero: FC = (): ReactElement => (
	<section className="page-hero">
		<div className="container">
			<Breadcrumbs
				items={[{ label: INDUSTRY_MESSAGE.TITLE }]}
				path={ROUTE.INDUSTRIES}
			/>
			<HeroCopy
				eyebrow={INDUSTRY_MESSAGE.HERO_EYEBROW}
				title={INDUSTRY_MESSAGE.HERO_TITLE}
				description={INDUSTRY_MESSAGE.HERO_DESCRIPTION}
			>
				<Link href={ROUTE.CONTACT} className="button button-primary">
					{INDUSTRY_MESSAGE.HERO_ACTION} <Arrow />
				</Link>
			</HeroCopy>
		</div>
	</section>
);
