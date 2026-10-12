import { CMS_ARTICLE_STATUS } from "@/lib/cms/constants";

export const LIBRARY_PAGE_SIZE = 12;

export const LIBRARY_FILTER = {
	ALL: "all",
	PUBLISHED: CMS_ARTICLE_STATUS.PUBLISHED,
	DRAFT: CMS_ARTICLE_STATUS.DRAFT,
} as const;

export type TLibraryFilter =
	(typeof LIBRARY_FILTER)[keyof typeof LIBRARY_FILTER];

export const LIBRARY_FILTERS: readonly TLibraryFilter[] = [
	LIBRARY_FILTER.ALL,
	LIBRARY_FILTER.PUBLISHED,
	LIBRARY_FILTER.DRAFT,
];

export const WORKSPACE_VIEW = {
	OPENING: "opening",
	LIBRARY: "library",
	LOADING: "loading",
	EDITOR: "editor",
} as const;

export type TWorkspaceView =
	(typeof WORKSPACE_VIEW)[keyof typeof WORKSPACE_VIEW];
