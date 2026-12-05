import { absoluteUrl, site } from "@/content/site";
import type { TCaseStudy } from "@/content/types";
import {
	APPLICATION_CATEGORY,
	KEYWORD_SEPARATOR,
	SCHEMA_FRAGMENT,
	SCHEMA_TYPE,
	type TSchemaNode,
} from "@/lib/seo/schema/constants";
import {
	organizationId,
	reference,
	schemaId,
	webPageId,
} from "@/lib/seo/schema/ids";
import { pageJsonLd } from "@/lib/seo/schema/web-page";
import { workPath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";

const softwareNode = (study: TCaseStudy, path: string): TSchemaNode => ({
	"@type": SCHEMA_TYPE.SOFTWARE_APPLICATION,
	"@id": schemaId(path, SCHEMA_FRAGMENT.SOFTWARE),
	name: study.project,
	applicationCategory: APPLICATION_CATEGORY,
	...(study.liveUrl ? { url: study.liveUrl } : {}),
});

const creativeWorkNode = (study: TCaseStudy, path: string): TSchemaNode => ({
	"@type": SCHEMA_TYPE.CREATIVE_WORK,
	"@id": schemaId(path, SCHEMA_FRAGMENT.CREATIVE_WORK),
	name: study.project,
	headline: study.title,
	abstract: study.summary,
	description: study.summary,
	url: absoluteUrl(path),
	inLanguage: site.locale,
	mainEntityOfPage: reference(webPageId(path)),
	dateCreated: String(study.year),
	creator: reference(organizationId()),
	about: softwareNode(study, path),
	...(study.cover ? { image: absoluteUrl(study.cover) } : {}),
	...(A.isNotEmpty(study.stack)
		? { keywords: A.join(study.stack, KEYWORD_SEPARATOR) }
		: {}),
});

export const studyJsonLd = (study: TCaseStudy): TSchemaNode => {
	const path = workPath(study.slug);
	return pageJsonLd(
		{
			type: SCHEMA_TYPE.WEB_PAGE,
			path,
			name: study.project,
			description: study.summary,
			breadcrumb: true,
			image: study.cover,
			mainEntity: reference(schemaId(path, SCHEMA_FRAGMENT.CREATIVE_WORK)),
		},
		[creativeWorkNode(study, path)],
	);
};
