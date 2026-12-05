import type {
	TCaseStudyDetail,
	TCaseStudySection,
} from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { A, S } from "@mobily/ts-belt";
import {
	DISCOVERY_SECTION_ID,
	GALLERY_SECTION_ID,
	PAGE_DESIGNS_SECTION_ID,
} from "../_constants/ids";

export type TStudyNavItem = {
	id: string;
	title: string;
};

export const hasPageDesigns = (study: TCaseStudyDetail): boolean =>
	A.isNotEmpty(study.pageDesigns ?? []);

export const hasDiscovery = (study: TCaseStudyDetail): boolean =>
	hasPageDesigns(study) || study.discovery !== undefined;

const optionalItem = (
	visible: boolean,
	item: TStudyNavItem,
): readonly TStudyNavItem[] => (visible ? [item] : []);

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
	return [
		...sections,
		...optionalItem(hasPageDesigns(study), {
			id: PAGE_DESIGNS_SECTION_ID,
			title: WORK_MESSAGE.PAGE_DESIGNS_TITLE,
		}),
		...optionalItem(hasDiscovery(study), {
			id: DISCOVERY_SECTION_ID,
			title: WORK_MESSAGE.DISCOVERY_TITLE,
		}),
		...optionalItem(A.isNotEmpty(study.gallery), {
			id: GALLERY_SECTION_ID,
			title: WORK_MESSAGE.GALLERY_TITLE,
		}),
	];
};
