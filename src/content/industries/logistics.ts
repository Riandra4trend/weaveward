import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TIndustry,
} from "@/content/types";

export const logisticsIndustry: TIndustry = {
	slug: INDUSTRY_SLUG.LOGISTICS,
	name: "Logistics",
	icon: ICON_NAME.LOGISTICS,
	headline: "Keep every moving part in view.",
	summary:
		"Software for connected logistics operations, from dispatch and field updates to warehouse visibility and useful delivery performance data.",
	intro:
		"Logistics depends on timely handoffs. We help connect the people, locations, and systems behind each movement so your team can act on a shared operational picture.",
	problems: [
		{
			title: "Delivery progress arrives through messages",
			body: "Dispatch teams spend time chasing status updates instead of handling exceptions.",
		},
		{
			title: "Planning is split across tools",
			body: "Orders, vehicles, drivers, and locations need to be considered together when making dispatch decisions.",
		},
		{
			title: "Operational reporting takes too long",
			body: "Fragmented delivery and warehouse records make it difficult to understand service performance.",
		},
	],
	solutions: [
		{
			title: "Dispatch and fleet workflows",
			body: "Manage assignments, delivery stages, and operational exceptions in a connected application.",
			service: SERVICE_SLUG.BUSINESS_SYSTEMS,
		},
		{
			title: "Field team applications",
			body: "Give drivers and warehouse teams task views, proof capture, and status reporting on mobile.",
			service: SERVICE_SLUG.MOBILE_APPS,
		},
		{
			title: "Planning and optimization tools",
			body: "Evaluate constraints and decision support for routing, demand, and resource allocation.",
			service: SERVICE_SLUG.AI_SOLUTIONS,
		},
		{
			title: "Delivery performance dashboards",
			body: "Track agreed service measures and identify recurring delays with a consistent reporting layer.",
			service: SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
		},
	],
	services: [
		SERVICE_SLUG.BUSINESS_SYSTEMS,
		SERVICE_SLUG.MOBILE_APPS,
		SERVICE_SLUG.AI_SOLUTIONS,
		SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
	],
	articleTags: ["logistics", "warehouse", "fleet", "delivery"],
};
