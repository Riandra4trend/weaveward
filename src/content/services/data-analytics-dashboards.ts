import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TService,
} from "@/content/types";

export const dataAnalyticsDashboardsService: TService = {
	slug: SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
	name: "Data & dashboards",
	headline: "Turn scattered data into a clearer direction.",
	summary:
		"Connected data pipelines and focused dashboards that give teams a shared view of performance and make the next decision easier to understand.",
	intro:
		"A dashboard is useful when it answers the right question. We work from your decisions back to the data, creating clear metrics and views your team can act on.",
	icon: ICON_NAME.DASHBOARD,
	problems: [
		{
			title: "Reports take more work than they should",
			body: "Teams spend hours exporting, combining, and checking data before a meeting can begin.",
		},
		{
			title: "The same metric has different answers",
			body: "Different definitions and disconnected sources undermine trust in the numbers.",
		},
		{
			title: "There is plenty of data and little direction",
			body: "Dense reports bury the signals that matter for an operational or strategic decision.",
		},
	],
	deliverables: [
		{
			title: "Executive and operational dashboards",
			body: "Focused views of sales, finance, operations, and agreed performance indicators.",
		},
		{
			title: "Data integration and pipelines",
			body: "Bring data from business systems into a consistent reporting layer with scheduled or event-driven updates.",
		},
		{
			title: "Embedded product analytics",
			body: "Place useful data views inside an application, with permissions appropriate to each user.",
		},
		{
			title: "Metric and data quality foundations",
			body: "Document definitions, ownership, checks, and refresh expectations so reports remain understandable.",
		},
	],
	stack: [
		{ group: "Pipelines", items: ["Python", "SQL", "API integrations"] },
		{
			group: "Storage",
			items: ["PostgreSQL", "Data warehouses", "Data modelling"],
		},
		{
			group: "Visualization",
			items: ["Power BI", "Custom dashboards", "Interactive charts"],
		},
	],
	industries: [
		INDUSTRY_SLUG.RETAIL,
		INDUSTRY_SLUG.LOGISTICS,
		INDUSTRY_SLUG.MANUFACTURING,
		INDUSTRY_SLUG.INSURANCE,
		INDUSTRY_SLUG.FOOD_BEVERAGE,
	],
	faqs: [
		{
			question: "Do we need a data warehouse before building a dashboard?",
			answer:
				"Not always. A small reporting need may work with a simpler data layer. A warehouse becomes useful when multiple sources, historical analysis, scale, or governance make direct connections difficult to maintain.",
		},
		{
			question: "Should we use Power BI or a custom dashboard?",
			answer:
				"We compare your audience, integrations, interaction needs, licensing, and reporting workflow. A standard BI tool suits many internal reports; a custom dashboard can suit embedded experiences or highly tailored operational use.",
		},
		{
			question: "Can a dashboard show real-time data?",
			answer:
				"Yes, where the source systems support it. We define the required freshness first, since live streaming, frequent polling, and scheduled updates have different complexity and operating costs.",
		},
		{
			question: "What if our source data is incomplete?",
			answer:
				"We identify the gaps and agree on data quality checks before treating the dashboard as a source for decisions. Missing or delayed data should be visible, and remediation becomes part of the implementation plan.",
		},
	],
};
