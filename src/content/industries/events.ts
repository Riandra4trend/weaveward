import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TIndustry,
} from "@/content/types";

export const eventsIndustry: TIndustry = {
	slug: INDUSTRY_SLUG.EVENTS,
	name: "Events",
	icon: ICON_NAME.EVENTS,
	headline: "Bring the plan, the people, and the experience together.",
	summary:
		"Event applications and planning tools that help teams coordinate guests, explore concepts, and manage the detail behind an engaging experience.",
	intro:
		"Events bring many moving parts into one moment. We create tools that help your team plan clearly, communicate with guests, and turn an idea into a coordinated experience.",
	problems: [
		{
			title: "Planning details live in too many places",
			body: "Vendor coordination, guest records, and task updates need to stay aligned as plans change.",
		},
		{
			title: "Guests need a clear digital journey",
			body: "Registration, information, and check-in should feel connected before and during the event.",
		},
		{
			title: "Concepts are difficult to communicate",
			body: "Teams and clients need a useful way to explore a visual direction before committing to execution.",
		},
	],
	solutions: [
		{
			title: "Registration and event portals",
			body: "Connected guest registration, event information, and administrative workflows.",
			service: SERVICE_SLUG.WEB_APPS,
		},
		{
			title: "Event team applications",
			body: "Mobile task access, attendee interactions, and operational updates where work happens.",
			service: SERVICE_SLUG.MOBILE_APPS,
		},
		{
			title: "AI-assisted concept exploration",
			body: "Explore venue and decor directions through visual tools, with the output reviewed as a concept.",
			service: SERVICE_SLUG.AI_SOLUTIONS,
		},
		{
			title: "Planning and coordination systems",
			body: "Bring schedules, vendors, resources, and responsibilities into a shared working view.",
			service: SERVICE_SLUG.BUSINESS_SYSTEMS,
		},
	],
	services: [
		SERVICE_SLUG.WEB_APPS,
		SERVICE_SLUG.MOBILE_APPS,
		SERVICE_SLUG.AI_SOLUTIONS,
		SERVICE_SLUG.BUSINESS_SYSTEMS,
	],
	articleTags: ["events", "venue", "decor", "visualization"],
};
