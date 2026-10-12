import { galleryDisplayImages } from "@/lib/case-study/gallery";
import type { TCaseStudyDetail } from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import type { FC, ReactElement } from "react";
import { GALLERY_SECTION_ID, headingId } from "../_constants/ids";
import styles from "./gallery.module.css";
import { GalleryGrid } from "./gallery-grid";
import { SectionHeader } from "./study-section";
import storyStyles from "./story.module.css";

export type TStudyGalleryProps = {
	study: TCaseStudyDetail;
	position: number;
};

export const StudyGallery: FC<TStudyGalleryProps> = (props): ReactElement => (
	<section
		id={GALLERY_SECTION_ID}
		aria-labelledby={headingId(GALLERY_SECTION_ID)}
		className={`${storyStyles.studySection} ${styles.gallery}`}
	>
		<SectionHeader
			id={GALLERY_SECTION_ID}
			title={WORK_MESSAGE.GALLERY_TITLE}
			position={props.position}
		/>
		{props.study.galleryIntro && (
			<p className={styles.intro}>{props.study.galleryIntro}</p>
		)}
		<GalleryGrid
			images={galleryDisplayImages(props.study.gallery)}
			layout={props.study.galleryLayout}
		/>
	</section>
);
