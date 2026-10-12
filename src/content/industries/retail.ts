import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TIndustry,
} from "@/content/types";

export const retailIndustry: TIndustry = {
	slug: INDUSTRY_SLUG.RETAIL,
	name: "Retail",
	icon: ICON_NAME.RETAIL,
	headline: "Connect the shop floor to the bigger picture.",
	summary:
		"Connected retail applications, inventory systems, and analytics that bring customers, stores, and operations into a clearer shared view.",
	intro:
		"From a single store to a growing operation, better decisions start with connected information. We build tools around the way your customers shop and your teams work.",
	problems: [
		{
			title: "Stock is difficult to see across channels",
			body: "Separate store, warehouse, and online records make availability and replenishment harder to manage.",
		},
		{
			title: "Customer journeys feel disconnected",
			body: "Loyalty, orders, and service requests sit in different systems without a consistent experience.",
		},
		{
			title: "Store activity is hard to measure",
			body: "Transactions explain sales, but do not always show traffic, operational bottlenecks, or customer movement.",
		},
	],
	solutions: [
		{
			title: "Unified stock and operations",
			body: "Inventory workflows, purchasing, and store views that connect to the systems you already use.",
			service: SERVICE_SLUG.BUSINESS_SYSTEMS,
		},
		{
			title: "Customer and loyalty experiences",
			body: "Web and mobile journeys for repeat visits, ordering, account access, and membership.",
			service: SERVICE_SLUG.MOBILE_APPS,
		},
		{
			title: "Retail performance dashboards",
			body: "Bring sales, stock, and operational indicators together around clearly defined metrics.",
			service: SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
		},
		{
			title: "Camera-based operational insights",
			body: "Pilot defined use cases such as people counting and queue monitoring with suitable camera feeds.",
			service: SERVICE_SLUG.COMPUTER_VISION,
		},
	],
	services: [
		SERVICE_SLUG.BUSINESS_SYSTEMS,
		SERVICE_SLUG.MOBILE_APPS,
		SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
		SERVICE_SLUG.COMPUTER_VISION,
	],
	articleTags: ["retail", "inventory", "ecommerce", "cctv"],
};
