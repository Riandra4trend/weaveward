import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { SERVICE_BY_SLUG } from "@/content/services";
import { absoluteUrl } from "@/content/site";
import { SERVICE_SLUG, type TFaq } from "@/content/types";
import { serviceJsonLd } from "./service-json-ld";

describe("serviceJsonLd", (): void => {
	it("links the page, the Service and every visible FAQ in one graph", (): void => {
		const service = SERVICE_BY_SLUG[SERVICE_SLUG.WEB_APPS];
		const url = absoluteUrl("/services/web-apps");
		const organization = { "@id": absoluteUrl("/#organization") };
		expect(serviceJsonLd(service)).toEqual({
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "WebPage",
					"@id": `${url}#webpage`,
					url,
					name: service.name,
					description: service.summary,
					inLanguage: "en",
					isPartOf: { "@id": absoluteUrl("/#website") },
					publisher: organization,
					about: { "@id": `${url}#service` },
					breadcrumb: { "@id": `${url}#breadcrumb` },
					mainEntity: { "@id": `${url}#service` },
				},
				{
					"@type": "Service",
					"@id": `${url}#service`,
					name: service.name,
					serviceType: service.name,
					description: service.summary,
					url,
					provider: organization,
					areaServed: { "@type": "Country", name: "Indonesia" },
					mainEntityOfPage: { "@id": `${url}#webpage` },
				},
				{
					"@type": "FAQPage",
					"@id": `${url}#faq`,
					url,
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
