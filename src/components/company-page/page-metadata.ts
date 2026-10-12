import type { Metadata } from "next";
import { sharedOpenGraph } from "@/content/metadata";
import { site } from "@/content/site";
import { pageAlternates } from "@/lib/seo/alternates";

export type TPageMetadataInput = {
	title: string;
	description: string;
	path: string;
};

const OPEN_GRAPH_TYPE = "website";
const TITLE_SEPARATOR = " | ";

export const companyPageMetadata = (input: TPageMetadataInput): Metadata => ({
	title: input.title,
	description: input.description,
	alternates: pageAlternates(input.path),
	openGraph: {
		type: OPEN_GRAPH_TYPE,
		...sharedOpenGraph,
		title: `${input.title}${TITLE_SEPARATOR}${site.name}`,
		description: input.description,
		url: input.path,
	},
});
