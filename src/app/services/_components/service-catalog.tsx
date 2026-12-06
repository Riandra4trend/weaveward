import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { PromptCard } from "@/components/company-page/prompt-card";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/content/services";
import type { TService } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";
import { ServiceCard } from "./service-card";

export const ServiceCatalog: FC = (): ReactElement => (
	<section className="section">
		<div className="container">
			<SectionHeading
				eyebrow={SERVICE_MESSAGE.CATALOG_EYEBROW}
				title={SERVICE_MESSAGE.CATALOG_TITLE}
				description={SERVICE_MESSAGE.CATALOG_DESCRIPTION}
			/>
			<div className="grid-3 service-catalog-grid">
				{A.mapWithIndex(
					services,
					(index: number, service: TService): ReactElement => (
						<ServiceCard key={service.slug} service={service} index={index} />
					),
				)}
				<PromptCard
					eyebrow={SERVICE_MESSAGE.PROMPT_EYEBROW}
					title={SERVICE_MESSAGE.PROMPT_TITLE}
					description={SERVICE_MESSAGE.PROMPT_DESCRIPTION}
					linkLabel={SERVICE_MESSAGE.PROMPT_LINK}
				/>
			</div>
		</div>
	</section>
);
