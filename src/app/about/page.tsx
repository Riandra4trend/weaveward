import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { pageAlternates } from "@/lib/seo/alternates";
import { aboutJsonLd } from "@/lib/seo/schema/pages";
import { ABOUT_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { AboutHero } from "./_components/about-hero";
import { AboutPerspective } from "./_components/about-perspective";
import { AboutProcess } from "./_components/about-process";
import { AboutRelationship } from "./_components/about-relationship";
import { AboutToolbox } from "./_components/about-toolbox";
import { AboutValues } from "./_components/about-values";

export const metadata: Metadata = {
	title: ABOUT_MESSAGE.META_TITLE,
	description: ABOUT_MESSAGE.META_DESCRIPTION,
	alternates: pageAlternates(ROUTE.ABOUT),
};

const AboutPage: FC = (): ReactElement => (
	<div className="company-page">
		<JsonLd data={aboutJsonLd()} />
		<AboutHero />
		<AboutPerspective />
		<AboutValues />
		<AboutProcess />
		<AboutRelationship />
		<AboutToolbox />
		<CtaBand
			title={ABOUT_MESSAGE.CTA_TITLE}
			description={ABOUT_MESSAGE.CTA_DESCRIPTION}
		/>
	</div>
);

export default AboutPage;
