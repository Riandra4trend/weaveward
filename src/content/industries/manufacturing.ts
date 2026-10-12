import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TIndustry,
} from "@/content/types";

export const manufacturingIndustry: TIndustry = {
	slug: INDUSTRY_SLUG.MANUFACTURING,
	name: "Manufacturing",
	icon: ICON_NAME.MANUFACTURING,
	headline: "Bring production and information into sync.",
	summary:
		"Connected production systems, inspection tools, and operational dashboards that make information easier to capture, review, and act on.",
	intro:
		"The factory floor and the planning desk need the same picture. We build software that connects operational records, visual signals, and decisions across your production workflow.",
	problems: [
		{
			title: "Production records lag behind the floor",
			body: "Paper logs and delayed entry make it harder to spot issues while they are happening.",
		},
		{
			title: "Inspection depends on repetitive review",
			body: "Visual checks can benefit from consistent capture and tools that direct attention to possible defects.",
		},
		{
			title: "Planning depends on disconnected data",
			body: "Inventory, production, maintenance, and orders are difficult to coordinate without shared information.",
		},
	],
	solutions: [
		{
			title: "Production and inventory workflows",
			body: "Capture production stages, stock movement, and approvals in a shared operational system.",
			service: SERVICE_SLUG.BUSINESS_SYSTEMS,
		},
		{
			title: "Visual inspection pilots",
			body: "Evaluate image-based detection of defined defects under real production conditions.",
			service: SERVICE_SLUG.COMPUTER_VISION,
		},
		{
			title: "Operational dashboards",
			body: "Bring production and quality indicators together with clear definitions and refresh expectations.",
			service: SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
		},
		{
			title: "Modernization planning",
			body: "Map system boundaries and prioritize a practical sequence of improvements and integrations.",
			service: SERVICE_SLUG.IT_CONSULTING,
		},
	],
	services: [
		SERVICE_SLUG.BUSINESS_SYSTEMS,
		SERVICE_SLUG.COMPUTER_VISION,
		SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
		SERVICE_SLUG.IT_CONSULTING,
	],
	articleTags: [
		"manufacturing",
		"quality control",
		"inspection",
		"digital twin",
	],
};
