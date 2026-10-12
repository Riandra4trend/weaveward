import { absoluteUrl, site } from "@/content/site";
import type { TSchemaNode, TWebPageType } from "./constants";
import {
	breadcrumbId,
	imageObject,
	jsonLdGraph,
	organizationId,
	reference,
	webPageId,
	websiteId,
} from "./ids";

export type TWebPageInput = {
	type: TWebPageType;
	path: string;
	name: string;
	description: string;
	breadcrumb: boolean;
	image?: string;
	about?: TSchemaNode;
	mainEntity?: TSchemaNode;
};

export const webPageNode = (input: TWebPageInput): TSchemaNode => ({
	"@type": input.type,
	"@id": webPageId(input.path),
	url: absoluteUrl(input.path),
	name: input.name,
	description: input.description,
	inLanguage: site.locale,
	isPartOf: reference(websiteId()),
	publisher: reference(organizationId()),
	...(input.about ? { about: input.about } : {}),
	...(input.breadcrumb
		? { breadcrumb: reference(breadcrumbId(input.path)) }
		: {}),
	...(input.image ? { primaryImageOfPage: imageObject(input.image) } : {}),
	...(input.mainEntity ? { mainEntity: input.mainEntity } : {}),
});

export const pageJsonLd = (
	input: TWebPageInput,
	nodes: readonly TSchemaNode[] = [],
): TSchemaNode => jsonLdGraph([webPageNode(input), ...nodes]);
