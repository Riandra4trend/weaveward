import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { pageAlternates } from "@/lib/seo/alternates";
import { servicesJsonLd } from "@/lib/seo/schema/pages";
import { SERVICE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { ProcessSection } from "./_components/process-section";
import { ServiceCatalog } from "./_components/service-catalog";
import { ServicesHero } from "./_components/services-hero";

export const metadata: Metadata = {
	title: SERVICE_MESSAGE.TITLE,
	description: SERVICE_MESSAGE.DESCRIPTION,
	alternates: pageAlternates(ROUTE.SERVICES),
};

const ServicesPage: FC = (): ReactElement => (
	<div className="company-page">
		<JsonLd data={servicesJsonLd()} />
		<ServicesHero />
		<ServiceCatalog />
		<ProcessSection
			className="section-soft"
			eyebrow={SERVICE_MESSAGE.PROCESS_EYEBROW}
			title={SERVICE_MESSAGE.PROCESS_TITLE}
			description={SERVICE_MESSAGE.PROCESS_DESCRIPTION}
		/>
		<CtaBand
			title={SERVICE_MESSAGE.CTA_TITLE}
			description={SERVICE_MESSAGE.CTA_DESCRIPTION}
		/>
	</div>
);

export default ServicesPage;
