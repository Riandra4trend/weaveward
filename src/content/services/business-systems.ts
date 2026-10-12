import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TService,
} from "@/content/types";

export const businessSystemsService: TService = {
	slug: SERVICE_SLUG.BUSINESS_SYSTEMS,
	name: "Business systems",
	headline: "Less busywork. More business clarity.",
	summary:
		"Custom operational systems that connect people, processes, and data, replacing fragmented spreadsheets with dependable everyday workflows.",
	intro:
		"Good software fits the way your business runs. We bring your processes into connected systems so teams can spend less time moving information and more time acting on it.",
	icon: ICON_NAME.SYSTEMS,
	problems: [
		{
			title: "Spreadsheets have become the system",
			body: "Multiple versions, manual checks, and unclear ownership make routine work harder as your organization grows.",
		},
		{
			title: "Teams see different versions of the truth",
			body: "Sales, finance, and operations each hold part of the picture, with no reliable flow between them.",
		},
		{
			title: "Your current software cannot keep up",
			body: "Workarounds accumulate when a legacy system no longer reflects how the business operates.",
		},
	],
	deliverables: [
		{
			title: "Operations and inventory systems",
			body: "Manage stock, transactions, purchasing, and movement across locations with a clear audit trail.",
		},
		{
			title: "Workflow and approval platforms",
			body: "Define responsibilities, route requests, and keep decisions visible without chasing messages.",
		},
		{
			title: "Integrated business tools",
			body: "Connect existing ERP, accounting, commerce, and customer tools around agreed sources of truth.",
		},
		{
			title: "Legacy modernization",
			body: "Replace or improve outdated components in stages, with migration and continuity planned from the start.",
		},
	],
	stack: [
		{ group: "Applications", items: ["React", "Next.js", "Node.js"] },
		{ group: "Data", items: ["PostgreSQL", "Data migration", "Audit logs"] },
		{
			group: "Connections",
			items: ["ERP integration", "Role-based access", "Workflow automation"],
		},
	],
	industries: [
		INDUSTRY_SLUG.RETAIL,
		INDUSTRY_SLUG.LOGISTICS,
		INDUSTRY_SLUG.MANUFACTURING,
		INDUSTRY_SLUG.HEALTHCARE,
		INDUSTRY_SLUG.FOOD_BEVERAGE,
	],
	faqs: [
		{
			question: "Should we buy an existing system or build a custom one?",
			answer:
				"We compare your requirements with the available tools first. Existing software is often suitable for standard processes. Custom development becomes useful when your workflow, integrations, or operating model needs a closer fit.",
		},
		{
			question: "Can we migrate from spreadsheets without stopping operations?",
			answer:
				"Migration can be phased. We review the source data, agree on cleanup responsibilities, test the import, and plan how old and new processes will run during the transition.",
		},
		{
			question: "How do permissions and audit trails work?",
			answer:
				"We define access around user roles and the sensitivity of each workflow. Important changes can be recorded with the user, time, and action so your team can investigate and review activity.",
		},
		{
			question: "Can different departments use the same system?",
			answer:
				"Yes. Shared data can support department-specific views and workflows. Discovery helps us agree on record ownership and handoffs so one system does not simply reproduce existing silos.",
		},
	],
};
