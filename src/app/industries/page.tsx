import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { pageAlternates } from "@/lib/seo/alternates";
import { industriesJsonLd } from "@/lib/seo/schema/pages";
import { INDUSTRY_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { IndustriesHero } from "./_components/industries-hero";
import { IndustryCatalog } from "./_components/industry-catalog";

export const metadata: Metadata = {
	title: INDUSTRY_MESSAGE.TITLE,
	description: INDUSTRY_MESSAGE.DESCRIPTION,
	alternates: pageAlternates(ROUTE.INDUSTRIES),
};

const IndustriesPage: FC = (): ReactElement => (
	<div className="company-page">
		<JsonLd data={industriesJsonLd()} />
		<IndustriesHero />
		<IndustryCatalog />
		<CtaBand
			title={INDUSTRY_MESSAGE.CTA_TITLE}
			description={INDUSTRY_MESSAGE.CTA_DESCRIPTION}
		/>
	</div>
);

export default IndustriesPage;
