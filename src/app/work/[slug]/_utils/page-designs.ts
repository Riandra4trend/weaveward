import type { TPageDesign } from "@/content/case-study-types";
import type { TCaseStudy } from "@/content/types";
import { A, S } from "@mobily/ts-belt";

export type TPageDesignView = TPageDesign & {
	address: string;
	liveUrl?: string;
};

export type TPageDesignViews = readonly [TPageDesignView, ...TPageDesignView[]];

export const isNonEmptyViews = (
	views: readonly TPageDesignView[],
): views is TPageDesignViews => A.isNotEmpty(views);
const LEADING_SLASHES = /^\/+/;

const TRAILING_SLASH = "/";

const HTTPS_PREFIX = /^https:\/\//;

export const livePageUrl = (liveUrl: string, path: string): string =>
	new URL(
		S.replaceByRe(path, LEADING_SLASHES, ""),
		S.endsWith(liveUrl, TRAILING_SLASH)
			? liveUrl
			: `${liveUrl}${TRAILING_SLASH}`,
	).href;

export const pageDesignViews = (
	study: TCaseStudy,
): readonly TPageDesignView[] =>
	A.map(study.pageDesigns ?? [], (design: TPageDesign): TPageDesignView => {
		const liveUrl =
			study.liveUrl === undefined
				? undefined
				: livePageUrl(study.liveUrl, design.path);
		return {
			...design,
			liveUrl,
			address:
				liveUrl === undefined
					? design.path
					: S.replaceByRe(liveUrl, HTTPS_PREFIX, ""),
		};
	});

export const jsonLdTypes = (
	designs: readonly TPageDesign[],
): readonly string[] =>
	A.uniq(
		A.flat(
			A.map(designs, (design: TPageDesign): readonly string[] => design.jsonLd),
		),
	);

export const jsonLdPageCount = (designs: readonly TPageDesign[]): number =>
	A.length(
		A.filter(designs, (design: TPageDesign): boolean =>
			A.isNotEmpty(design.jsonLd),
		),
	);
