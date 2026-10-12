import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import styles from "@/components/company-page/company-page.module.css";
import { Icon } from "@/components/icon";
import { SERVICE_BY_SLUG } from "@/content/services";
import type { TIndustry, TServiceSlug } from "@/content/types";
import { INDUSTRY_MESSAGE } from "@/messages";
import { industryPanelDescription } from "../_utils/industry-copy";

export type TIndustryHeroPanelProps = {
	industry: TIndustry;
};

export const IndustryHeroPanel: FC<TIndustryHeroPanelProps> = (
	props,
): ReactElement => (
	<div className="hero-panel service-hero-panel">
		<span className="card-icon">
			<Icon name={props.industry.icon} />
		</span>
		<span className="eyebrow">{INDUSTRY_MESSAGE.PANEL_EYEBROW}</span>
		<h2 className={styles.lines}>{INDUSTRY_MESSAGE.PANEL_TITLE}</h2>
		<p>{industryPanelDescription(props.industry)}</p>
		<div className="stack-tags">
			{A.map(
				props.industry.services,
				(slug: TServiceSlug): ReactElement => (
					<span key={slug}>{SERVICE_BY_SLUG[slug].name}</span>
				),
			)}
		</div>
	</div>
);
