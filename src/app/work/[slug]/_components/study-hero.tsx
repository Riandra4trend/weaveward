import { Arrow } from "@/components/arrow";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Eyebrow } from "@/components/eyebrow";
import { Icon } from "@/components/icon";
import { ICON_NAME, SERVICE_SLUG, type TServiceSlug } from "@/content/types";
import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { APP_MESSAGE, WORK_MESSAGE } from "@/messages";
import { anchorPath, ROUTE, servicePath, workPath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import Image from "next/image";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { SERVICE_LABEL } from "../../_constants/service-labels";
import { PROJECT_STORY_ID } from "../_constants/ids";
import { EXTERNAL_REL, EXTERNAL_TARGET } from "@/shared/external-link";
import { AtAGlance } from "./at-a-glance";
import styles from "./hero.module.css";

export type TStudyHeroProps = {
	study: TCaseStudyDetail;
};

const PREVIEW_SIZES = "(max-width: 900px) 100vw, 55vw";

const PREVIEW_PRIORITY = "high";

const PREVIEW_LOADING = "eager";

const StudyPreview: FC<TStudyHeroProps> = (props): ReactElement => {
	const study = props.study;
	const fallbackIcon = A.includes(study.services, SERVICE_SLUG.AI_SOLUTIONS)
		? ICON_NAME.AI
		: ICON_NAME.WEB;
	return (
		<figure className={styles.preview}>
			<div className={styles.visual}>
				{study.cover ? (
					<Image
						src={study.cover}
						alt={
							study.coverAlt ||
							`${study.project} ${APP_MESSAGE.PROJECT_PREVIEW_ALT}`
						}
						fill
						sizes={PREVIEW_SIZES}
						unoptimized
						loading={PREVIEW_LOADING}
						fetchPriority={PREVIEW_PRIORITY}
					/>
				) : (
					<div className={styles.previewFallback}>
						<Icon name={fallbackIcon} />
						<h2>{study.project}</h2>
						<p>{study.summary}</p>
					</div>
				)}
			</div>
			{study.cover && (
				<figcaption className={styles.caption}>
					<span>{study.coverCaption || WORK_MESSAGE.PREVIEW_CAPTION}</span>
					<a href={study.cover} target={EXTERNAL_TARGET} rel={EXTERNAL_REL}>
						{WORK_MESSAGE.VIEW_LARGER} <Arrow />
					</a>
				</figcaption>
			)}
		</figure>
	);
};

const StudyLinks: FC<TStudyHeroProps> = (props): ReactElement => (
	<div className={styles.actions}>
		{props.study.liveUrl && (
			<a
				href={props.study.liveUrl}
				target={EXTERNAL_TARGET}
				rel={EXTERNAL_REL}
				className="button button-primary"
			>
				{WORK_MESSAGE.OPEN_LIVE_DEMO} <Arrow />
			</a>
		)}
		{props.study.sourceUrl && (
			<a
				href={props.study.sourceUrl}
				target={EXTERNAL_TARGET}
				rel={EXTERNAL_REL}
				className="button button-secondary"
			>
				{WORK_MESSAGE.VIEW_SOURCE}
			</a>
		)}
	</div>
);

export const StudyHero: FC<TStudyHeroProps> = (props): ReactElement => {
	const study = props.study;
	return (
		<section className={`page-hero ${styles.hero}`}>
			<div className="container">
				<Breadcrumbs
					items={[
						{ label: WORK_MESSAGE.BREADCRUMB, href: ROUTE.WORK },
						{ label: study.project },
					]}
					path={workPath(study.slug)}
				/>
				<div className={styles.grid}>
					<div className={styles.copy}>
						<div className={styles.top}>
							<Eyebrow>{WORK_MESSAGE.STUDY_EYEBROW}</Eyebrow>
						</div>
						<h1>{study.project}</h1>
						<p className={styles.headline}>{study.title}</p>
						<p className={styles.description}>{study.summary}</p>
						{(study.liveUrl || study.sourceUrl) && <StudyLinks study={study} />}
						<a href={anchorPath(PROJECT_STORY_ID)} className="text-link">
							{WORK_MESSAGE.EXPLORE_BUILD} <Arrow />
						</a>
						<div className={styles.services}>
							{A.map(
								study.services,
								(service: TServiceSlug): ReactElement => (
									<Link href={servicePath(service)} key={service}>
										{SERVICE_LABEL[service]}
									</Link>
								),
							)}
						</div>
					</div>
					<StudyPreview study={study} />
				</div>
				<AtAGlance study={study} />
			</div>
		</section>
	);
};
