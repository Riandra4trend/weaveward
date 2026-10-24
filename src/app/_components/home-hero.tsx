import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { Eyebrow } from "@/components/eyebrow";
import { HOME_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { heroScenes } from "./hero-stage/hero-scenes";
import { HeroStage } from "./hero-stage/hero-stage";

export const HomeHero: FC = (): ReactElement => (
	<section className="home-hero">
		<div className="container hero-grid">
			<div className="hero-copy">
				<Eyebrow>{HOME_MESSAGE.HERO_EYEBROW}</Eyebrow>
				<h1>
					{HOME_MESSAGE.HERO_TITLE_FIRST}
					<br />
					{HOME_MESSAGE.HERO_TITLE_SECOND}
					<br />
					<span>{HOME_MESSAGE.HERO_TITLE_HIGHLIGHT}</span>
				</h1>
				<p>{HOME_MESSAGE.HERO_DESCRIPTION}</p>
				<div className="button-row">
					<Link className="button button-primary" href={ROUTE.CONTACT}>
						{HOME_MESSAGE.HERO_PRIMARY_CTA} <Arrow />
					</Link>
					<Link className="button button-secondary" href={ROUTE.WORK}>
						{HOME_MESSAGE.HERO_SECONDARY_CTA} <Arrow />
					</Link>
				</div>
				<div className="hero-caption">
					<span className="status-dot" />
					{HOME_MESSAGE.HERO_CAPTION}
				</div>
			</div>
			<HeroStage scenes={heroScenes()} />
		</div>
	</section>
);
