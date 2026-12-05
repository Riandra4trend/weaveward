import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TService,
} from "@/content/types";

export const websiteDevelopmentService: TService = {
	slug: SERVICE_SLUG.WEBSITE_DEVELOPMENT,
	name: "Website development",
	headline: "Websites that are easy to find and easy to use.",
	summary:
		"Company websites, e-commerce stores, booking platforms and 3D product experiences, responsive on laptop, iPad and phone, SEO friendly and GEO ready with llms.txt and JSON-LD on every page.",
	intro:
		"We design and build websites around the questions your customers ask, then make every page clear to search engines and AI assistants: canonical URLs, a sitemap, llms.txt and structured data from the first release.",
	icon: ICON_NAME.DEVICES,
	problems: [
		{
			title: "Customers cannot find the answer",
			body: "Prices, opening hours, policies and availability are buried in images or PDFs, so people and AI assistants leave without the facts they came for.",
		},
		{
			title: "The site breaks on a phone",
			body: "A layout designed only for a laptop crops, overflows or hides the booking button on a tablet or a phone, where most visits begin.",
		},
		{
			title: "Search engines see less than visitors do",
			body: "Missing titles, duplicate descriptions, no sitemap and no structured data make a good site harder to index and harder to quote.",
		},
	],
	deliverables: [
		{
			title: "Company and service websites",
			body: "Clear pages for what you offer, who it is for, prices, policies and how to get in touch, written answer first.",
		},
		{
			title: "E-commerce and booking platforms",
			body: "Product catalogues, carts, room and trip search, date pickers and enquiry flows that work the same on every screen size.",
		},
		{
			title: "3D product experiences",
			body: "Interactive three.js scenes and scroll-driven product stories, with a static fallback for reduced motion and slower devices.",
		},
		{
			title: "Search and AI discovery",
			body: "Unique titles and descriptions, canonical URLs, an XML sitemap, robots.txt, llms.txt, llms-full.txt and JSON-LD on every page.",
		},
	],
	stack: [
		{ group: "Sites", items: ["Astro", "Next.js", "TypeScript"] },
		{ group: "Interaction and 3D", items: ["React", "three.js", "GSAP"] },
		{
			group: "Discovery",
			items: ["JSON-LD", "llms.txt", "XML sitemap"],
		},
	],
	industries: [
		INDUSTRY_SLUG.RETAIL,
		INDUSTRY_SLUG.FOOD_BEVERAGE,
		INDUSTRY_SLUG.HEALTHCARE,
		INDUSTRY_SLUG.LOGISTICS,
	],
	faqs: [
		{
			question: "What is llms.txt and why does my website need one?",
			answer:
				"llms.txt is a plain-text file at the root of a site that lists its important pages with a short summary of each, following the format proposed at llmstxt.org. We also publish llms-full.txt with the full text of every public page. AI assistants can read both without parsing the layout, which makes it easier for them to answer questions about your business accurately.",
		},
		{
			question: "What does JSON-LD on every page mean?",
			answer:
				"Each page carries a script of type application/ld+json that describes its content with schema.org types, such as Organization, Product, Dentist, BreadcrumbList or FAQPage. Search engines and AI assistants read this structured data alongside the visible text, so prices, addresses, opening hours and offers are stated in a form a machine can parse.",
		},
		{
			question: "Will the site work on a laptop, an iPad and a phone?",
			answer:
				"Yes. Every page is designed and checked at laptop, tablet and phone widths. Our website case studies show each page captured at all three sizes, so you can review the layouts before deciding.",
		},
		{
			question: "How long does a website take?",
			answer:
				"It depends on the number of pages, the content you already have, and features such as a catalogue, booking flow or 3D scene. After a short discovery we share a phased plan with dates for design, build, content and launch, and the assumptions behind them.",
		},
	],
};
