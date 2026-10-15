import { breadcrumbJsonLd, breadcrumbTrail } from "@/components/breadcrumbs";
import { serializeJsonLd } from "@/components/json-ld";
import { services } from "@/content/services";
import { absoluteUrl } from "@/content/site";
import { PRERENDERED_ARTICLES, PRERENDERED_CASE_STUDIES } from "@/lib/content";
import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { studyJsonLd } from "@/app/work/[slug]/_utils/study-schema";
import type { TSchemaNode } from "./constants";
import {
	aboutJsonLd,
	articleCategoryJsonLd,
	articlesJsonLd,
	contactJsonLd,
	homeJsonLd,
	servicesJsonLd,
} from "./pages";
import { organizationNode, siteJsonLd } from "./site-graph";

const ORGANIZATION = absoluteUrl("/#organization");

const graphOf = (data: TSchemaNode): readonly TSchemaNode[] =>
	data["@graph"] as readonly TSchemaNode[];

describe("site graph", (): void => {
	it("describes the organisation and the website with stable ids", (): void => {
		const data = siteJsonLd();
		expect(JSON.parse(serializeJsonLd(data))["@context"]).toBe(
			"https://schema.org",
		);
		const [organization, website] = graphOf(data);
		expect(organization).toMatchObject({
			"@type": "Organization",
			"@id": ORGANIZATION,
			name: "Weaveward",
			legalName: "Weaveward",
			url: absoluteUrl("/"),
			email: "business@weaveward.com",
			slogan: "Software and AI built around the way your business runs",
			logo: {
				"@type": "ImageObject",
				url: absoluteUrl("/brand/logo-512.png"),
				width: 512,
				height: 512,
			},
			areaServed: { "@type": "Country", name: "Indonesia" },
		});
		expect(website).toEqual({
			"@type": "WebSite",
			"@id": absoluteUrl("/#website"),
			name: "Weaveward",
			url: absoluteUrl("/"),
			description: expect.any(String),
			inLanguage: "en",
			publisher: { "@id": ORGANIZATION },
		});
	});

	it("lists every contact channel, services and tools, and no empty sameAs", (): void => {
		const organization = organizationNode();
		expect(organization.contactPoint).toEqual([
			{
				"@type": "ContactPoint",
				contactType: "sales",
				email: "sales@weaveward.com",
			},
			{
				"@type": "ContactPoint",
				contactType: "customer service",
				email: "business@weaveward.com",
			},
			{
				"@type": "ContactPoint",
				contactType: "partnerships",
				email: "partnership@weaveward.com",
			},
			{
				"@type": "ContactPoint",
				contactType: "technical support",
				email: "support@weaveward.com",
			},
		]);
		expect(organization.knowsAbout).toEqual(
			expect.arrayContaining([
				"Web apps",
				"Computer vision",
				"TypeScript",
				"PyTorch",
			]),
		);
		expect(organization).not.toHaveProperty("sameAs");
	});
});

describe("page graphs", (): void => {
	it("types each company page and links it to the site", (): void => {
		expect(graphOf(homeJsonLd())[0]).toMatchObject({
			"@type": "WebPage",
			"@id": absoluteUrl("/#webpage"),
			isPartOf: { "@id": absoluteUrl("/#website") },
			about: { "@id": ORGANIZATION },
		});
		expect(graphOf(homeJsonLd())[0]).not.toHaveProperty("breadcrumb");
		expect(graphOf(aboutJsonLd())[0]).toMatchObject({
			"@type": "AboutPage",
			breadcrumb: { "@id": absoluteUrl("/about#breadcrumb") },
		});
		expect(graphOf(contactJsonLd())[0]["@type"]).toBe("ContactPage");
	});

	it("lists collection items in order with positions", (): void => {
		const page = graphOf(servicesJsonLd())[0];
		const list = page.mainEntity as TSchemaNode;
		expect(page["@type"]).toBe("CollectionPage");
		expect(list.numberOfItems).toBe(services.length);
		expect((list.itemListElement as readonly TSchemaNode[])[0]).toEqual({
			"@type": "ListItem",
			position: 1,
			url: absoluteUrl("/services/web-apps"),
			name: "Web apps",
		});
		expect(graphOf(articlesJsonLd([]))[0]).not.toHaveProperty("mainEntity");
	});

	it("describes an article category hub as a collection of its articles", (): void => {
		const articles = A.take(PRERENDERED_ARTICLES, 2);
		const page = graphOf(
			articleCategoryJsonLd({
				slug: "ai",
				name: "AI",
				intro: "Intro",
				articles,
			}),
		)[0];
		expect(page).toMatchObject({
			"@type": "CollectionPage",
			"@id": absoluteUrl("/blog/category/ai#webpage"),
			breadcrumb: { "@id": absoluteUrl("/blog/category/ai#breadcrumb") },
		});
		expect((page.mainEntity as TSchemaNode).numberOfItems).toBe(2);
	});

	it("describes a case study as a CreativeWork about a business application", (): void => {
		const study = PRERENDERED_CASE_STUDIES[0];
		const work = graphOf(studyJsonLd(study))[1];
		expect(work).toMatchObject({
			"@type": "CreativeWork",
			name: study.project,
			headline: study.title,
			abstract: study.summary,
			dateCreated: String(study.year),
			creator: { "@id": ORGANIZATION },
			about: {
				"@type": "SoftwareApplication",
				name: study.project,
				applicationCategory: "BusinessApplication",
			},
		});
		expect(work).not.toHaveProperty("creativeWorkStatus");
		expect(work).not.toHaveProperty("aggregateRating");
		expect(work).not.toHaveProperty("offers");
	});
});

describe("breadcrumbJsonLd", (): void => {
	it("gives the list a stable id and points the last crumb at the page", (): void => {
		const trail = breadcrumbTrail([
			{ label: "Services", href: "/services" },
			{ label: "Web apps" },
		]);
		expect(breadcrumbJsonLd(trail, "/services/web-apps")).toEqual({
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			"@id": absoluteUrl("/services/web-apps#breadcrumb"),
			itemListElement: [
				{
					"@type": "ListItem",
					position: 1,
					name: "Home",
					item: absoluteUrl("/"),
				},
				{
					"@type": "ListItem",
					position: 2,
					name: "Services",
					item: absoluteUrl("/services"),
				},
				{
					"@type": "ListItem",
					position: 3,
					name: "Web apps",
					item: absoluteUrl("/services/web-apps"),
				},
			],
		});
	});
});
