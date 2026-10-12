import { absoluteUrl } from "@/content/site";
import type { TService } from "@/content/types";
import {
	SCHEMA_FRAGMENT,
	SCHEMA_TYPE,
	type TSchemaNode,
} from "@/lib/seo/schema/constants";
import { faqPageNodes } from "@/lib/seo/schema/faq";
import {
	organizationId,
	reference,
	schemaId,
	webPageId,
} from "@/lib/seo/schema/ids";
import { areaServed } from "@/lib/seo/schema/site-graph";
import { pageJsonLd } from "@/lib/seo/schema/web-page";
import { servicePath } from "@/shared/routes";

export const serviceJsonLd = (service: TService): TSchemaNode => {
	const path = servicePath(service.slug);
	const serviceId = schemaId(path, SCHEMA_FRAGMENT.SERVICE);
	return pageJsonLd(
		{
			type: SCHEMA_TYPE.WEB_PAGE,
			path,
			name: service.name,
			description: service.summary,
			breadcrumb: true,
			about: reference(serviceId),
			mainEntity: reference(serviceId),
		},
		[
			{
				"@type": SCHEMA_TYPE.SERVICE,
				"@id": serviceId,
				name: service.name,
				serviceType: service.name,
				description: service.summary,
				url: absoluteUrl(path),
				provider: reference(organizationId()),
				areaServed: areaServed(),
				mainEntityOfPage: reference(webPageId(path)),
			},
			...faqPageNodes(path, service.faqs),
		],
	);
};
