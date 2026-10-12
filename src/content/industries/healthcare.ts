import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TIndustry,
} from "@/content/types";

export const healthcareIndustry: TIndustry = {
	slug: INDUSTRY_SLUG.HEALTHCARE,
	name: "Healthcare",
	icon: ICON_NAME.HEALTHCARE,
	headline: "Thoughtful software for the work around care.",
	summary:
		"Applications and operational systems for healthcare administration, designed around appointment flows, team coordination, and careful data handling.",
	intro:
		"Good administrative tools help teams focus on people. We work on the operational side of healthcare, connecting appointments, records, and workflows with clear access boundaries.",
	problems: [
		{
			title: "Appointment journeys involve too many steps",
			body: "Scheduling, confirmations, and rescheduling can create friction for patients and administrative teams.",
		},
		{
			title: "Operational records are scattered",
			body: "Multiple tools make it difficult to coordinate requests, resources, and service status.",
		},
		{
			title: "Sensitive information needs clear boundaries",
			body: "Access, retention, and integration responsibilities should be planned before systems are connected.",
		},
	],
	solutions: [
		{
			title: "Appointment and patient-facing portals",
			body: "Clear booking, confirmation, and administrative request journeys for agreed service workflows.",
			service: SERVICE_SLUG.WEB_APPS,
		},
		{
			title: "Clinic administration tools",
			body: "Coordinate schedules, service queues, inventory, and internal requests in one operational view.",
			service: SERVICE_SLUG.BUSINESS_SYSTEMS,
		},
		{
			title: "Mobile access",
			body: "Build accessible mobile interfaces for appropriate administrative and communication tasks.",
			service: SERVICE_SLUG.MOBILE_APPS,
		},
		{
			title: "System planning and integration",
			body: "Review requirements, sensitive data flows, and existing systems before deciding how to connect them.",
			service: SERVICE_SLUG.IT_CONSULTING,
		},
	],
	services: [
		SERVICE_SLUG.WEB_APPS,
		SERVICE_SLUG.BUSINESS_SYSTEMS,
		SERVICE_SLUG.MOBILE_APPS,
		SERVICE_SLUG.IT_CONSULTING,
	],
	articleTags: ["healthcare", "clinic", "appointments", "booking"],
};
