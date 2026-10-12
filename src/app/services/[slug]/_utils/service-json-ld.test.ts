import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { SERVICE_BY_SLUG } from "@/content/services";
import { absoluteUrl, site } from "@/content/site";
import { SERVICE_SLUG, type TFaq } from "@/content/types";
import { serviceJsonLd } from "./service-json-ld";

describe("serviceJsonLd", (): void => {
	it("describes the service and every FAQ as one schema.org graph", (): void => {
		const service = SERVICE_BY_SLUG[SERVICE_SLUG.WEB_APPS];
		expect(serviceJsonLd(service)).toEqual({
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "Service",
					name: service.name,
					description: service.summary,
					url: absoluteUrl("/services/web-apps"),
					provider: { "@type": "Organization", name: site.name, url: site.url },
					areaServed: { "@type": "Country", name: "Indonesia" },
				},
				{
					"@type": "FAQPage",
					mainEntity: A.map(
						service.faqs,
						(faq: TFaq): Record<string, unknown> => ({
							"@type": "Question",
							name: faq.question,
							acceptedAnswer: { "@type": "Answer", text: faq.answer },
						}),
					),
				},
			],
		});
	});
});
