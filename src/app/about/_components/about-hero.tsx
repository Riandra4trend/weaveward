import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { Breadcrumbs, type TBreadcrumbItem } from "@/components/breadcrumbs";
import { Eyebrow } from "@/components/eyebrow";
import { ABOUT_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

const BREADCRUMB_ITEMS: readonly TBreadcrumbItem[] = [
	{ label: ABOUT_MESSAGE.BREADCRUMB },
];

const AboutManifesto: FC = (): ReactElement => (
	<div className="hero-panel about-manifesto">
		<span className="eyebrow">{ABOUT_MESSAGE.MANIFESTO_EYEBROW}</span>
		<h2>
			{ABOUT_MESSAGE.MANIFESTO_TITLE_FIRST}
			<br />
			{ABOUT_MESSAGE.MANIFESTO_TITLE_SECOND}
		</h2>
		<p>{ABOUT_MESSAGE.MANIFESTO_DESCRIPTION}</p>
		<div className="stack-tags">
			{A.map(
				ABOUT_MESSAGE.MANIFESTO_TAGS,
				(tag: string): ReactElement => (
					<span key={tag}>{tag}</span>
				),
			)}
		</div>
	</div>
);

export const AboutHero: FC = (): ReactElement => (
	<section className="page-hero">
		<div className="container">
			<Breadcrumbs items={BREADCRUMB_ITEMS} path={ROUTE.ABOUT} />
			<div className="hero-layout">
				<div className="hero-copy">
					<Eyebrow>{ABOUT_MESSAGE.HERO_EYEBROW}</Eyebrow>
					<h1>
						{ABOUT_MESSAGE.HERO_TITLE_FIRST}
						<br />
						{ABOUT_MESSAGE.HERO_TITLE_SECOND}
					</h1>
					<p>{ABOUT_MESSAGE.HERO_DESCRIPTION}</p>
					<div className="hero-actions">
						<Link href={ROUTE.CONTACT} className="button button-primary">
							{ABOUT_MESSAGE.HERO_CTA} <Arrow />
						</Link>
					</div>
				</div>
				<AboutManifesto />
			</div>
		</div>
	</section>
);
