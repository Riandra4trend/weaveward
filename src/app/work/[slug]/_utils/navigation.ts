import type {
	TCaseStudyDetail,
	TCaseStudySection,
} from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { A, S } from "@mobily/ts-belt";
import { GALLERY_SECTION_ID } from "../_constants/ids";

export type TStudyNavItem = {
	id: string;
	title: string;
};

export const studyNavItems = (
	study: TCaseStudyDetail,
): readonly TStudyNavItem[] => {
	const sections = A.filterMap(
		study.sections,
		(section: TCaseStudySection): TStudyNavItem | undefined =>
			S.isEmpty(section.title)
				? undefined
				: { id: section.id, title: section.title },
	);
	const gallery: readonly TStudyNavItem[] = A.isEmpty(study.gallery)
		? []
		: [{ id: GALLERY_SECTION_ID, title: WORK_MESSAGE.GALLERY_TITLE }];
	return [...sections, ...gallery];
};
