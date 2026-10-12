import { ICON_NAME, SERVICE_SLUG, type TCaseStudy } from "@/content/types";
import { APP_MESSAGE } from "@/messages";
import { workPath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import Image from "next/image";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "./arrow";
import { Icon } from "./icon";

export type TWorkCardProps = {
	study: TCaseStudy;
	headingLevel?: 2 | 3;
};

const CARD_IMAGE_SIZES =
	"(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 40vw";

const previewAlt = (study: TCaseStudy): string =>
	study.coverAlt || `${study.project} ${APP_MESSAGE.PROJECT_PREVIEW_ALT}`;

const CoverArt: FC<TWorkCardProps> = (props): ReactElement => {
	const study = props.study;
	const icon = A.includes(study.services, SERVICE_SLUG.AI_SOLUTIONS)
		? ICON_NAME.AI
		: ICON_NAME.WEB;
	return (
		<>
			<span className="art-grid" />
			<span className="art-kicker">
				{APP_MESSAGE.WORK_CARD_KICKER} {study.year}
			</span>
			<span className="art-symbol">
				<Icon name={icon} />
			</span>
			<span className="art-title">{study.project}</span>
			<span className="art-label">
				{study.status} / {study.industry}
			</span>
		</>
	);
};

export const WorkCard: FC<TWorkCardProps> = (props): ReactElement => {
	const study = props.study;
	const Heading = props.headingLevel === 2 ? "h2" : "h3";
	return (
		<Link href={workPath(study.slug)} className="work-card">
			<div
				className={`project-art${study.cover ? " project-art-preview" : ""}`}
			>
				{study.cover ? (
					<Image
						src={study.cover}
						alt={previewAlt(study)}
						fill
						sizes={CARD_IMAGE_SIZES}
						unoptimized
					/>
				) : (
					<CoverArt study={study} />
				)}
			</div>
			<div className="work-card-body">
				<div className="card-meta">
					<span>{study.industry}</span>
					<span className="status-badge">{study.status}</span>
				</div>
				<div className="card-heading">
					<Heading>{study.project}</Heading>
					<Arrow />
				</div>
				<p>{study.summary}</p>
				<span className="card-link">
					{APP_MESSAGE.WORK_CARD_LINK} <Arrow />
				</span>
			</div>
		</Link>
	);
};
