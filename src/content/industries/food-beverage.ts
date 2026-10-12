import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TIndustry,
} from "@/content/types";

export const foodBeverageIndustry: TIndustry = {
	slug: INDUSTRY_SLUG.FOOD_BEVERAGE,
	name: "Food & beverage",
	icon: ICON_NAME.FOOD,
	headline: "A smoother flow, from order to operations.",
	summary:
		"Digital ordering, stock workflows, and performance dashboards that connect front-of-house experiences with the work behind every service.",
	intro:
		"A good service experience depends on what happens behind it. We connect customer ordering, kitchen handoffs, and operational information around the way your business serves people.",
	problems: [
		{
			title: "Orders move through disconnected channels",
			body: "Front-of-house, online orders, and kitchen updates need a consistent flow to avoid confusion.",
		},
		{
			title: "Stock and purchasing need more visibility",
			body: "Manual records make it harder to follow ingredient movement and plan replenishment.",
		},
		{
			title: "Outlet performance is difficult to compare",
			body: "Different reporting formats can hide useful patterns across products, times, and locations.",
		},
	],
	solutions: [
		{
			title: "Ordering and reservation experiences",
			body: "Web journeys for menus, QR ordering, reservations, and direct customer interactions.",
			service: SERVICE_SLUG.WEB_APPS,
		},
		{
			title: "Kitchen and outlet workflows",
			body: "Connect order stages, operational tasks, and outlet management around clear handoffs.",
			service: SERVICE_SLUG.BUSINESS_SYSTEMS,
		},
		{
			title: "Customer membership tools",
			body: "Create mobile experiences for repeat ordering, membership, and customer account access.",
			service: SERVICE_SLUG.MOBILE_APPS,
		},
		{
			title: "Sales and stock dashboards",
			body: "Bring agreed sales, product, and inventory indicators into a view your managers can use.",
			service: SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
		},
	],
	services: [
		SERVICE_SLUG.WEB_APPS,
		SERVICE_SLUG.BUSINESS_SYSTEMS,
		SERVICE_SLUG.MOBILE_APPS,
		SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
	],
	articleTags: ["food", "restaurant", "pos", "ordering"],
};
