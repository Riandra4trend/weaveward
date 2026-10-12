import { Breadcrumbs, type TBreadcrumbItem } from "@/components/breadcrumbs";
import { Eyebrow } from "@/components/eyebrow";
import { ARTICLE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import type { FC, ReactElement } from "react";
import styles from "../blog.module.css";

const BREADCRUMB_ITEMS: readonly TBreadcrumbItem[] = [
	{ label: ARTICLE_MESSAGE.BREADCRUMB },
];

export const ArticlesHero: FC = (): ReactElement => (
	<section className="page-hero">
		<div className="container">
			<Breadcrumbs items={BREADCRUMB_ITEMS} path={ROUTE.ARTICLES} />
			<div className={styles.intro}>
				<Eyebrow>{ARTICLE_MESSAGE.HERO_EYEBROW}</Eyebrow>
				<h1>{ARTICLE_MESSAGE.HERO_TITLE}</h1>
				<p>{ARTICLE_MESSAGE.HERO_INTRO}</p>
			</div>
		</div>
	</section>
);
