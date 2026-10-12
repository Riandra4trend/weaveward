import type { TCaseStudySection } from "@/lib/case-study/types";
import { S } from "@mobily/ts-belt";
import type { FC, ReactElement, ReactNode } from "react";
import { headingId } from "../_constants/ids";
import { sectionNumber } from "../_utils/format";
import styles from "./story.module.css";

export type TStudySectionProps = {
	section: TCaseStudySection;
	position: number;
	children: ReactNode;
};

export type TSectionHeaderProps = {
	id: string;
	title: string;
	position: number;
};

export const SectionHeader: FC<TSectionHeaderProps> = (props): ReactElement => (
	<div className={styles.sectionHeader}>
		<span className={styles.sectionNumber} aria-hidden>
			{sectionNumber(props.position)}
		</span>
		<h2 id={headingId(props.id)} className={styles.sectionTitle}>
			{props.title}
		</h2>
	</div>
);

export const StudySection: FC<TStudySectionProps> = (props): ReactElement => {
	const titled = !S.isEmpty(props.section.title);
	return (
		<section
			id={props.section.id}
			className={styles.studySection}
			aria-labelledby={titled ? headingId(props.section.id) : undefined}
		>
			{titled && (
				<SectionHeader
					id={props.section.id}
					title={props.section.title}
					position={props.position}
				/>
			)}
			{props.children}
		</section>
	);
};
