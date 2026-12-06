import { Arrow } from "@/components/arrow";
import type { TPageDesign } from "@/content/case-study-types";
import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement, ReactNode } from "react";
import { DISCOVERY_SECTION_ID, headingId } from "../_constants/ids";
import { EXTERNAL_REL, EXTERNAL_TARGET } from "@/shared/external-link";
import {
	discoveryFiles,
	hasLlmsFiles,
	type TDiscoveryFile,
} from "../_utils/discovery";
import { jsonLdPageCount, jsonLdTypes } from "../_utils/page-designs";
import styles from "./discovery.module.css";
import { SectionHeader } from "./study-section";
import storyStyles from "./story.module.css";

export type TDiscoverySectionProps = {
	study: TCaseStudyDetail;
	position: number;
};

type TDiscoveryBlockProps = {
	title: string;
	body: string;
	children?: ReactNode;
};

const DiscoveryBlock: FC<TDiscoveryBlockProps> = (props): ReactElement => (
	<div className={styles.block}>
		<h3 className={styles.blockTitle}>{props.title}</h3>
		<p className={styles.blockBody}>{props.body}</p>
		{props.children}
	</div>
);

type TStructuredDataBlockProps = {
	designs: readonly TPageDesign[];
};

const StructuredDataBlock: FC<TStructuredDataBlockProps> = (
	props,
): ReactElement => {
	const designs = props.designs;
	const pages = jsonLdPageCount(designs);
	const total = A.length(designs);
	return (
		<DiscoveryBlock
			title={
				pages === total
					? WORK_MESSAGE.DISCOVERY_DATA_TITLE_ALL
					: WORK_MESSAGE.DISCOVERY_DATA_TITLE
			}
			body={WORK_MESSAGE.DISCOVERY_DATA_BODY(pages, total)}
		>
			<ul className={styles.chips}>
				{A.map(
					jsonLdTypes(designs),
					(type: string): ReactElement => (
						<li key={type} className={styles.chip}>
							{type}
						</li>
					),
				)}
			</ul>
		</DiscoveryBlock>
	);
};

export const DiscoverySection: FC<TDiscoverySectionProps> = (
	props,
): ReactElement => {
	const files = discoveryFiles(props.study.discovery);
	const designs = props.study.pageDesigns ?? [];
	const structured = jsonLdPageCount(designs) > 0;
	return (
		<section
			id={DISCOVERY_SECTION_ID}
			aria-labelledby={headingId(DISCOVERY_SECTION_ID)}
			className={storyStyles.studySection}
		>
			<SectionHeader
				id={DISCOVERY_SECTION_ID}
				title={WORK_MESSAGE.DISCOVERY_TITLE}
				position={props.position}
			/>
			<p className={styles.intro}>{WORK_MESSAGE.DISCOVERY_INTRO}</p>
			<div className={styles.blocks}>
				<DiscoveryBlock
					title={WORK_MESSAGE.DISCOVERY_SEO_TITLE}
					body={WORK_MESSAGE.DISCOVERY_SEO_BODY}
				/>
				{hasLlmsFiles(props.study.discovery) && (
					<DiscoveryBlock
						title={WORK_MESSAGE.DISCOVERY_GEO_TITLE}
						body={WORK_MESSAGE.DISCOVERY_GEO_BODY}
					/>
				)}
				{structured && <StructuredDataBlock designs={designs} />}
			</div>
			{A.isNotEmpty(files) && (
				<nav
					className={styles.files}
					aria-label={WORK_MESSAGE.DISCOVERY_FILES_LABEL}
				>
					<span className={styles.filesLabel}>
						{WORK_MESSAGE.DISCOVERY_FILES_LABEL}
					</span>
					<ul className={styles.fileList}>
						{A.map(
							files,
							(file: TDiscoveryFile): ReactElement => (
								<li key={file.href}>
									<a
										href={file.href}
										target={EXTERNAL_TARGET}
										rel={EXTERNAL_REL}
										className={styles.file}
									>
										{file.label} <Arrow />
									</a>
								</li>
							),
						)}
					</ul>
				</nav>
			)}
		</section>
	);
};
