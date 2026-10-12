import { capabilityCount } from "@/lib/case-study/select";
import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { industryPath } from "@/shared/routes";
import { A, S } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement, ReactNode } from "react";
import { GLANCE_HEADING_ID } from "../_constants/ids";
import styles from "./hero.module.css";

export type TAtAGlanceProps = {
	study: TCaseStudyDetail;
};

type TGlanceTile = {
	label: string;
	value: ReactNode;
	visible: boolean;
};

const glanceTiles = (study: TCaseStudyDetail): readonly TGlanceTile[] => [
	{
		label: WORK_MESSAGE.GLANCE_STAGE,
		value: (
			<span className={styles.stage}>
				<span className={styles.stageDot} aria-hidden />
				{study.status}
			</span>
		),
		visible: true,
	},
	{
		label: WORK_MESSAGE.GLANCE_INDUSTRY,
		value: study.industrySlug ? (
			<Link href={industryPath(study.industrySlug)}>{study.industry}</Link>
		) : (
			study.industry
		),
		visible: !S.isEmpty(study.industry),
	},
	{
		label: WORK_MESSAGE.GLANCE_CONTEXT,
		value: study.client,
		visible: !S.isEmpty(study.client),
	},
	{
		label: WORK_MESSAGE.GLANCE_CAPABILITIES,
		value: capabilityCount(study),
		visible: capabilityCount(study) > 0,
	},
	{
		label: WORK_MESSAGE.GLANCE_TECHNOLOGIES,
		value: A.length(study.stack),
		visible: A.isNotEmpty(study.stack),
	},
	{ label: WORK_MESSAGE.GLANCE_YEAR, value: study.year, visible: true },
];

export const AtAGlance: FC<TAtAGlanceProps> = (props): ReactElement => (
	<div className={styles.glance}>
		<h2 id={GLANCE_HEADING_ID} className={styles.glanceTitle}>
			{WORK_MESSAGE.GLANCE_TITLE}
		</h2>
		<dl className={styles.tiles}>
			{A.map(
				A.filter(
					glanceTiles(props.study),
					(tile: TGlanceTile): boolean => tile.visible,
				),
				(tile: TGlanceTile): ReactElement => (
					<div className={styles.tile} key={tile.label}>
						<dt>{tile.label}</dt>
						<dd>{tile.value}</dd>
					</div>
				),
			)}
		</dl>
	</div>
);
