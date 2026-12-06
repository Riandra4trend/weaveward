import { Arrow } from "@/components/arrow";
import { WORK_MESSAGE } from "@/messages";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { EXTERNAL_REL, EXTERNAL_TARGET } from "@/shared/external-link";
import type { TPageDesignView } from "../_utils/page-designs";
import styles from "./page-designs.module.css";

export type TPageDesignDetailsProps = {
	design: TPageDesignView;
};

export const PageDesignDetails: FC<TPageDesignDetailsProps> = (
	props,
): ReactElement => (
	<div className={styles.details}>
		<h3 className={styles.pageTitle}>{props.design.page}</h3>
		{S.isNotEmpty(props.design.summary) && (
			<p className={styles.summary}>{props.design.summary}</p>
		)}
		{A.isNotEmpty(props.design.jsonLd) && (
			<div className={styles.types}>
				<span className={styles.typesLabel}>
					{WORK_MESSAGE.PAGE_DESIGN_JSON_LD}
				</span>
				<ul className={styles.chips}>
					{A.map(
						props.design.jsonLd,
						(type: string): ReactElement => (
							<li key={type} className={styles.chip}>
								{type}
							</li>
						),
					)}
				</ul>
			</div>
		)}
		{props.design.liveUrl && (
			<a
				href={props.design.liveUrl}
				target={EXTERNAL_TARGET}
				rel={EXTERNAL_REL}
				className="text-link"
			>
				{WORK_MESSAGE.OPEN_PAGE_LIVE} <Arrow />
			</a>
		)}
	</div>
);
