import { renderMarkdownDocument } from "@/lib/markdown/render";
import type { TRenderOptions } from "@/lib/markdown/types";
import { toCaseStudySections } from "./sections";
import type { TCaseStudySection } from "./types";

export const parseCaseStudySections = async (
	markdown: string,
	options: TRenderOptions = {},
): Promise<readonly TCaseStudySection[]> =>
	toCaseStudySections((await renderMarkdownDocument(markdown, options)).tree);
