import { Arrow } from "@/components/arrow";
import type { TCaseStudy } from "@/content/types";
import { APP_MESSAGE, SERVICE_MESSAGE } from "@/messages";
import { EXTERNAL_REL, EXTERNAL_TARGET } from "@/shared/external-link";
import { workPath } from "@/shared/routes";
import Image from "next/image";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import styles from "./portfolio.module.css";

export type TPortfolioCardProps = {
	study: TCaseStudy;
};

const COVER_SIZES = "(max-width: 640px) 100vw, (max-width: 1050px) 50vw, 400px";

export const PortfolioCard: FC<TPortfolioCardProps> = (props): ReactElement => {
	const study = props.study;
	return (
		<article className={styles.card}>
			<div className={styles.cover}>
				{study.cover ? (
					<Image
						src={study.cover}
						alt={
							study.coverAlt ||
							`${study.project} ${APP_MESSAGE.PROJECT_PREVIEW_ALT}`
						}
						fill
						sizes={COVER_SIZES}
						unoptimized
					/>
				) : (
					<span className={styles.coverName} aria-hidden>
						{study.project}
					</span>
				)}
			</div>
			<div className={styles.body}>
				<h4 className={styles.name}>{study.project}</h4>
				<p className={styles.summary}>{study.summary}</p>
				<div className={styles.actions}>
					<Link
						href={workPath(study.slug)}
						className="button button-secondary"
						aria-label={SERVICE_MESSAGE.PORTFOLIO_CASE_STUDY_LABEL(
							study.project,
						)}
					>
						{SERVICE_MESSAGE.PORTFOLIO_CASE_STUDY} <Arrow />
					</Link>
					{study.liveUrl && (
						<a
							href={study.liveUrl}
							target={EXTERNAL_TARGET}
							rel={EXTERNAL_REL}
							className="text-link"
							aria-label={SERVICE_MESSAGE.PORTFOLIO_LIVE_DEMO_LABEL(
								study.project,
							)}
						>
							{SERVICE_MESSAGE.PORTFOLIO_LIVE_DEMO} <Arrow />
						</a>
					)}
				</div>
			</div>
		</article>
	);
};
