import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TIndustry,
} from "@/content/types";

export const insuranceIndustry: TIndustry = {
	slug: INDUSTRY_SLUG.INSURANCE,
	name: "Insurance",
	icon: ICON_NAME.INSURANCE,
	headline: "Make complex workflows easier to navigate.",
	summary:
		"Digital insurance workflows that connect documents, visual evidence, and operational data while keeping important decisions with your team.",
	intro:
		"Insurance operations involve detail, evidence, and accountability. We build tools that help people find the right information and move a case through a clear, reviewable process.",
	problems: [
		{
			title: "Evidence is spread across channels",
			body: "Images, documents, and messages need to be collected and connected to the correct case.",
		},
		{
			title: "Manual review consumes attention",
			body: "Repetitive extraction and preliminary review can leave less time for the decisions that need expertise.",
		},
		{
			title: "The process is hard to follow",
			body: "Unclear handoffs and incomplete status information make case progress difficult to manage.",
		},
	],
	solutions: [
		{
			title: "Claims and case management",
			body: "Structured intake, evidence access, and status workflows with permissions and auditability.",
			service: SERVICE_SLUG.BUSINESS_SYSTEMS,
		},
		{
			title: "Document intelligence",
			body: "Extract and organize relevant information with validation and human review where needed.",
			service: SERVICE_SLUG.AI_SOLUTIONS,
		},
		{
			title: "Visual assessment assistance",
			body: "Explore image-based triage and evidence review with representative evaluation data.",
			service: SERVICE_SLUG.COMPUTER_VISION,
		},
		{
			title: "Operational oversight",
			body: "Make workloads, process stages, and agreed service indicators visible to the right teams.",
			service: SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
		},
	],
	services: [
		SERVICE_SLUG.BUSINESS_SYSTEMS,
		SERVICE_SLUG.AI_SOLUTIONS,
		SERVICE_SLUG.COMPUTER_VISION,
		SERVICE_SLUG.DATA_ANALYTICS_DASHBOARDS,
	],
	articleTags: ["insurance", "claims", "damage assessment", "document ai"],
};
