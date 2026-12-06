import { DEVICE } from "@/content/case-study-types";
import { WORK_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import Image from "next/image";
import type { FC, ReactElement } from "react";
import { DEVICE_LABEL } from "../_constants/devices";
import { headingId, PAGE_DESIGNS_SECTION_ID } from "../_constants/ids";
import type { TPageDesignView, TPageDesignViews } from "../_utils/page-designs";
import styles from "./page-designs.module.css";
import { PageDesignsViewer } from "./page-designs-viewer";
import { SectionHeader } from "./study-section";
import storyStyles from "./story.module.css";

export type TPageDesignsSectionProps = {
	designs: TPageDesignViews;
	position: number;
};

type TLaptopCapturesProps = {
	designs: TPageDesignViews;
};

const CAPTURE_LOADING = "lazy";

const LaptopCaptures: FC<TLaptopCapturesProps> = (props): ReactElement => (
	<ol className={styles.fallback}>
		{A.map(
			props.designs,
			(design: TPageDesignView): ReactElement => (
				<li key={design.path} className={styles.fallbackItem}>
					<h3 className={styles.pageTitle}>{design.page}</h3>
					<Image
						src={design.laptop.src}
						alt={WORK_MESSAGE.PAGE_DESIGN_ALT(
							design.page,
							DEVICE_LABEL[DEVICE.LAPTOP],
						)}
						width={design.laptop.width}
						height={design.laptop.height}
						loading={CAPTURE_LOADING}
						className={styles.capture}
						unoptimized
					/>
				</li>
			),
		)}
	</ol>
);

export const PageDesignsSection: FC<TPageDesignsSectionProps> = (
	props,
): ReactElement => (
	<section
		id={PAGE_DESIGNS_SECTION_ID}
		aria-labelledby={headingId(PAGE_DESIGNS_SECTION_ID)}
		className={`${storyStyles.studySection} ${styles.section}`}
	>
		<SectionHeader
			id={PAGE_DESIGNS_SECTION_ID}
			title={WORK_MESSAGE.PAGE_DESIGNS_TITLE}
			position={props.position}
		/>
		<p className={styles.intro}>{WORK_MESSAGE.PAGE_DESIGNS_INTRO}</p>
		<PageDesignsViewer designs={props.designs} />
		<noscript>
			<LaptopCaptures designs={props.designs} />
		</noscript>
	</section>
);
