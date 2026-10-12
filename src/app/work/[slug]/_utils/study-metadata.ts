import { sharedOpenGraph } from "@/content/metadata";
import { pageAlternates } from "@/lib/seo/alternates";
import type { TCaseStudy } from "@/content/types";
import { WORK_MESSAGE } from "@/messages";
import { workPath } from "@/shared/routes";
import { S } from "@mobily/ts-belt";
import type { Metadata } from "next";

const OPEN_GRAPH_TYPE = "website";

const VECTOR_EXTENSION = ".svg";

const sharingImage = (study: TCaseStudy): string | undefined =>
	study.sharingImage ||
	(study.cover !== undefined && S.endsWith(study.cover, VECTOR_EXTENSION)
		? undefined
		: study.cover);

export const studyMetadata = (study: TCaseStudy): Metadata => {
	const image = sharingImage(study);
	return {
		title: study.project,
		description: study.summary,
		alternates: pageAlternates(workPath(study.slug)),
		openGraph: {
			type: OPEN_GRAPH_TYPE,
			...sharedOpenGraph,
			title: WORK_MESSAGE.SHARE_TITLE(study.project, study.title),
			description: study.summary,
			url: workPath(study.slug),
			...(image
				? { images: [{ url: image, alt: study.coverAlt || study.project }] }
				: {}),
		},
	};
};
