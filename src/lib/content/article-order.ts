import type { TArticleSummary } from "@/content/types";

export const byNewestThenTitle = (
	first: TArticleSummary,
	second: TArticleSummary,
): number =>
	second.date.localeCompare(first.date) ||
	first.title.localeCompare(second.title);
