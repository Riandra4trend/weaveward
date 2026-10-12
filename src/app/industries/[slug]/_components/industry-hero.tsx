import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { HeroCopy } from "@/components/company-page/hero-copy";
import type { TIndustry } from "@/content/types";
import { INDUSTRY_MESSAGE } from "@/messages";
import { anchorPath, industryPath, ROUTE } from "@/shared/routes";
import { INDUSTRY_SECTION_ID } from "../_constants/section-id";
import { industryContactHref, industryEyebrow } from "../_utils/industry-copy";
import { IndustryHeroPanel } from "./industry-hero-panel";

export type TIndustryHeroProps = {
	industry: TIndustry;
};

export const IndustryHero: FC<TIndustryHeroProps> = (props): ReactElement => (
	<section className="page-hero">
		<div className="container">
			<Breadcrumbs
				items={[
					{ label: INDUSTRY_MESSAGE.TITLE, href: ROUTE.INDUSTRIES },
					{ label: props.industry.name },
				]}
				path={industryPath(props.industry.slug)}
			/>
			<div className="hero-layout">
				<HeroCopy
					eyebrow={industryEyebrow(props.industry)}
					title={props.industry.headline}
					description={props.industry.intro}
				>
					<Link
						href={industryContactHref(props.industry)}
						className="button button-primary"
					>
						{INDUSTRY_MESSAGE.BOOK_CONSULTATION} <Arrow />
					</Link>
					<Link
						href={anchorPath(INDUSTRY_SECTION_ID.SOLUTIONS)}
						className="text-link"
					>
						{INDUSTRY_MESSAGE.EXPLORE_SOLUTIONS} <Arrow />
					</Link>
				</HeroCopy>
				<IndustryHeroPanel industry={props.industry} />
			</div>
		</div>
	</section>
);
