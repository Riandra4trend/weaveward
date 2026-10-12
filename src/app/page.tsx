import type { Metadata } from "next";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { TechMarquee } from "@/components/tech-marquee/tech-marquee";
import { getArticles, getCaseStudies } from "@/lib/content";
import { pageAlternates } from "@/lib/seo/alternates";
import { homeJsonLd } from "@/lib/seo/schema/pages";
import { ROUTE } from "@/shared/routes";
import { HomeArticles } from "./_components/home-articles";
import { HomeCapabilityStrip } from "./_components/home-capability-strip";
import { HomeHero } from "./_components/home-hero";
import { HomeIndustries } from "./_components/home-industries";
import { HomeProcess } from "./_components/home-process";
import { HomeServices } from "./_components/home-services";
import { HomeWork } from "./_components/home-work";
import { latestArticles, selectFeaturedWork } from "./_utils/home-content";

export const metadata: Metadata = { alternates: pageAlternates(ROUTE.HOME) };

const HomePage: FC = async (): Promise<ReactElement> => {
	await connection();
	const [studies, articles] = await Promise.all([
		getCaseStudies(),
		getArticles(),
	]);
	return (
		<>
			<JsonLd data={homeJsonLd()} />
			<HomeHero />
			<HomeCapabilityStrip />
			<TechMarquee />
			<HomeServices />
			<HomeWork studies={selectFeaturedWork(studies)} />
			<HomeProcess />
			<HomeIndustries />
			<HomeArticles articles={latestArticles(articles)} />
			<CtaBand />
		</>
	);
};

export default HomePage;
