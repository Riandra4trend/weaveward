import { services } from "@/content/services";
import {
	absoluteUrl,
	CONTACT_CHANNELS,
	publicSameAs,
	site,
	type TContactChannelInfo,
} from "@/content/site";
import { TECH_ITEMS, type TTechItem } from "@/content/tech-stack";
import type { TService } from "@/content/types";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import {
	AREA_SERVED,
	LOGO_SIZE,
	SCHEMA_FRAGMENT,
	SCHEMA_TYPE,
	type TSchemaNode,
} from "./constants";
import {
	jsonLdGraph,
	organizationId,
	reference,
	schemaId,
	websiteId,
} from "./ids";

export const areaServed = (): TSchemaNode => ({
	"@type": SCHEMA_TYPE.COUNTRY,
	name: AREA_SERVED,
});

const contactPoint = (channel: TContactChannelInfo): TSchemaNode => ({
	"@type": SCHEMA_TYPE.CONTACT_POINT,
	contactType: channel.schemaContactType,
	email: channel.email,
});

const knowsAbout = (): readonly string[] =>
	A.uniq([
		...A.map(services, (service: TService): string => service.name),
		...A.map(TECH_ITEMS, (item: TTechItem): string => item.name),
	]);

const logo = (): TSchemaNode => ({
	"@type": SCHEMA_TYPE.IMAGE_OBJECT,
	"@id": schemaId(ROUTE.HOME, SCHEMA_FRAGMENT.LOGO),
	url: absoluteUrl(ROUTE.BRAND_LOGO),
	contentUrl: absoluteUrl(ROUTE.BRAND_LOGO),
	width: LOGO_SIZE,
	height: LOGO_SIZE,
	caption: site.name,
});

export const organizationNode = (): TSchemaNode => {
	const sameAs = publicSameAs();
	return {
		"@type": SCHEMA_TYPE.ORGANIZATION,
		"@id": organizationId(),
		name: site.name,
		legalName: site.legalName,
		url: absoluteUrl(ROUTE.HOME),
		description: site.description,
		slogan: site.tagline,
		email: site.email,
		logo: logo(),
		contactPoint: A.map(CONTACT_CHANNELS, contactPoint),
		areaServed: areaServed(),
		knowsAbout: knowsAbout(),
		...(A.isNotEmpty(sameAs) ? { sameAs } : {}),
	};
};

export const websiteNode = (): TSchemaNode => ({
	"@type": SCHEMA_TYPE.WEBSITE,
	"@id": websiteId(),
	name: site.name,
	url: absoluteUrl(ROUTE.HOME),
	description: site.description,
	inLanguage: site.locale,
	publisher: reference(organizationId()),
});

export const siteJsonLd = (): TSchemaNode =>
	jsonLdGraph([organizationNode(), websiteNode()]);
