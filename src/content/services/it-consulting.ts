import {
	ICON_NAME,
	INDUSTRY_SLUGS,
	SERVICE_SLUG,
	type TService,
} from "@/content/types";

export const itConsultingService: TService = {
	slug: SERVICE_SLUG.IT_CONSULTING,
	name: "IT consulting",
	headline: "A clear next step for your technology.",
	summary:
		"Practical technology consulting to clarify requirements, assess existing systems, choose an architecture, and plan the right next investment.",
	intro:
		"You do not need to have every answer before we talk. We help turn business questions into a practical technology plan, with the tradeoffs clear and the next step achievable.",
	icon: ICON_NAME.CONSULTING,
	problems: [
		{
			title: "You know the problem, but not the right solution",
			body: "Different tools and approaches sound promising, but the tradeoffs are difficult to compare.",
		},
		{
			title: "A project needs a clearer plan",
			body: "Unclear requirements and assumptions can leave teams working toward different outcomes.",
		},
		{
			title: "Existing systems need an independent review",
			body: "A practical assessment helps identify risks and priorities before the next investment.",
		},
	],
	deliverables: [
		{
			title: "Discovery and requirements",
			body: "Map users, business processes, system boundaries, and priorities into a reviewable project scope.",
		},
		{
			title: "Architecture and technology planning",
			body: "Compare realistic approaches, document tradeoffs, and plan how a solution fits existing systems.",
		},
		{
			title: "System and codebase assessments",
			body: "Review maintainability, key risks, performance, and implementation gaps with prioritized recommendations.",
		},
		{
			title: "Digital transformation roadmaps",
			body: "Break a broad ambition into achievable initiatives, dependencies, and decision points.",
		},
	],
	stack: [
		{
			group: "Discovery",
			items: ["Workflow mapping", "Requirements", "Prototyping"],
		},
		{
			group: "Assessment",
			items: ["Architecture review", "Code review", "Integration planning"],
		},
		{
			group: "Planning",
			items: ["Technology roadmaps", "Delivery planning", "Documentation"],
		},
	],
	industries: [...INDUSTRY_SLUGS],
	faqs: [
		{
			question: "Can we work with you before deciding what to build?",
			answer:
				"Yes. Discovery is designed to clarify the problem and evaluate the options before committing to development. The output can be a scope, prototype, assessment, or technology roadmap depending on your needs.",
		},
		{
			question: "Can you review a system built by another vendor?",
			answer:
				"Yes, when you can provide the necessary authorization and access. We agree on the review scope and deliver a practical assessment with evidence and prioritized recommendations.",
		},
		{
			question: "Does consulting have to lead to a development project?",
			answer:
				"No. A consulting engagement can stand on its own. The goal is to give your team a useful basis for deciding what to do next, including improving an existing process or using an available tool.",
		},
		{
			question: "What should we prepare for the first conversation?",
			answer:
				"A description of the business problem, the people affected, the tools you currently use, and any known constraints is enough to start. Existing process notes or screenshots are useful, but a finished specification is not required.",
		},
	],
};
