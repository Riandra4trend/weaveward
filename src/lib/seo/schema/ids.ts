import { absoluteUrl } from "@/content/site";
import { ROUTE } from "@/shared/routes";
import {
	SCHEMA_CONTEXT,
	SCHEMA_FRAGMENT,
	SCHEMA_TYPE,
	type TSchemaNode,
} from "./constants";

export type TSchemaReference = {
	"@id": string;
};

export const schemaId = (path: string, fragment: string): string =>
	`${absoluteUrl(path)}${fragment}`;

export const organizationId = (): string =>
	schemaId(ROUTE.HOME, SCHEMA_FRAGMENT.ORGANIZATION);

export const websiteId = (): string =>
	schemaId(ROUTE.HOME, SCHEMA_FRAGMENT.WEBSITE);

export const webPageId = (path: string): string =>
	schemaId(path, SCHEMA_FRAGMENT.WEB_PAGE);

export const breadcrumbId = (path: string): string =>
	schemaId(path, SCHEMA_FRAGMENT.BREADCRUMB);

export const reference = (id: string): TSchemaReference => ({ "@id": id });

export const imageObject = (path: string): TSchemaNode => ({
	"@type": SCHEMA_TYPE.IMAGE_OBJECT,
	url: absoluteUrl(path),
});

export const jsonLdGraph = (nodes: readonly TSchemaNode[]): TSchemaNode => ({
	"@context": SCHEMA_CONTEXT,
	"@graph": nodes,
});
