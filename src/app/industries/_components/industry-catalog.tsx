import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { PromptCard } from "@/components/company-page/prompt-card";
import { SectionHeading } from "@/components/section-heading";
import { industries } from "@/content/industries";
import type { TIndustry } from "@/content/types";
import { INDUSTRY_MESSAGE } from "@/messages";
import { IndustryCard } from "./industry-card";

export const IndustryCatalog: FC = (): ReactElement => (
	<section className="section">
		<div className="container">
			<SectionHeading
				eyebrow={INDUSTRY_MESSAGE.CATALOG_EYEBROW}
				title={INDUSTRY_MESSAGE.CATALOG_TITLE}
				description={INDUSTRY_MESSAGE.CATALOG_DESCRIPTION}
			/>
			<div className="grid-3">
				{A.map(
					industries,
					(industry: TIndustry): ReactElement => (
						<IndustryCard key={industry.slug} industry={industry} />
					),
				)}
				<PromptCard
					eyebrow={INDUSTRY_MESSAGE.PROMPT_EYEBROW}
					title={INDUSTRY_MESSAGE.PROMPT_TITLE}
					description={INDUSTRY_MESSAGE.PROMPT_DESCRIPTION}
					linkLabel={INDUSTRY_MESSAGE.PROMPT_LINK}
				/>
			</div>
		</div>
	</section>
);
