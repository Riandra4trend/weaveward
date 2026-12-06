export const PROJECT_STORY_ID = "project-story";

export const GALLERY_SECTION_ID = "project-gallery";

export const PAGE_DESIGNS_SECTION_ID = "page-designs";

export const DISCOVERY_SECTION_ID = "search-and-ai-discovery";

export const PAGE_DESIGN_PANEL_ID = "page-design-panel";

export const GLANCE_HEADING_ID = "at-a-glance";

export const headingId = (id: string): string => `${id}-heading`;

export const tabId = (sectionId: string, index: number): string =>
	`${sectionId}-tab-${index + 1}`;

export const panelId = (sectionId: string, index: number): string =>
	`${sectionId}-panel-${index + 1}`;

export const stepBodyId = (stepId: string): string => `${stepId}-body`;

export const paletteTitleId = (sectionId: string): string =>
	`${sectionId}-palette`;
