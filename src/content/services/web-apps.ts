import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TService,
} from "@/content/types";

export const webAppsService: TService = {
	slug: SERVICE_SLUG.WEB_APPS,
	name: "Web apps",
	headline: "Web experiences that move your business forward.",
	summary:
		"Purpose-built web applications, customer portals, and digital products that bring your workflows together in one clear experience.",
	intro:
		"From the first interaction to the work behind the scenes, we build web applications around your users, your operations, and the way your business grows.",
	icon: ICON_NAME.WEB,
	problems: [
		{
			title: "Your website cannot do the real work",
			body: "A brochure site can tell your story, but customers also need to book, order, manage accounts, or get support.",
		},
		{
			title: "Work happens across disconnected tools",
			body: "Separate spreadsheets, forms, and inboxes create repeated entry and make it difficult to see what is happening.",
		},
		{
			title: "A good product feels difficult to use",
			body: "Slow pages and confusing journeys add friction at the moment a user needs to take action.",
		},
	],
	deliverables: [
		{
			title: "Customer and partner portals",
			body: "A single place to manage accounts, requests, documents, and progress with the right access for each user.",
		},
		{
			title: "Business web applications",
			body: "Tools for bookings, approvals, orders, and daily operations, tailored to the workflow your team actually uses.",
		},
		{
			title: "Digital products and MVPs",
			body: "A focused first release that lets you test an idea with users before investing in the next layer of features.",
		},
		{
			title: "Integrations and APIs",
			body: "Connect your application to existing systems, payment providers, and third-party services with reliable data flows.",
		},
	],
	stack: [
		{ group: "Interfaces", items: ["Next.js", "React", "TypeScript"] },
		{
			group: "Data and services",
			items: ["PostgreSQL", "Node.js", "REST APIs"],
		},
		{
			group: "Delivery",
			items: ["Cloud deployment", "Automated testing", "Monitoring"],
		},
	],
	industries: [
		INDUSTRY_SLUG.RETAIL,
		INDUSTRY_SLUG.HEALTHCARE,
		INDUSTRY_SLUG.FOOD_BEVERAGE,
		INDUSTRY_SLUG.EVENTS,
	],
	faqs: [
		{
			question: "Should we start with an MVP or a complete application?",
			answer:
				"We start with the business goal and the most important user journey. If the idea needs validation, a focused MVP is often a sensible first step. If a known workflow already runs your business, we define the features needed for a reliable operational release.",
		},
		{
			question: "Can you connect the app to our existing tools?",
			answer:
				"Yes. We review the available APIs, export formats, access permissions, and data quality before proposing an integration. Any limitations are identified during discovery rather than left until launch.",
		},
		{
			question: "How do you estimate cost and timeline?",
			answer:
				"The estimate depends on scope, user roles, integrations, design complexity, and operational requirements. After reviewing your needs, we provide a phased proposal with deliverables and assumptions so you can make an informed decision.",
		},
		{
			question: "What happens after the application launches?",
			answer:
				"We agree on the handover and support scope before release. This can include documentation, team onboarding, monitoring, maintenance, and a plan for improvements based on user feedback.",
		},
	],
};
