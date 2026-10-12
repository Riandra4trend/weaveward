import {
	ICON_NAME,
	INDUSTRY_SLUGS,
	SERVICE_SLUG,
	type TService,
} from "@/content/types";

export const dedicatedDevelopmentTeamService: TService = {
	slug: SERVICE_SLUG.DEDICATED_DEVELOPMENT_TEAM,
	name: "Dedicated development team",
	headline: "Your roadmap. A team to move it forward.",
	summary:
		"Monthly development support that extends your team with agreed frontend, backend, mobile, and QA capacity while you own the product roadmap.",
	intro:
		"Extend your delivery capacity with a dedicated team working alongside yours. You set the product direction and priorities; we agree on the roles, monthly capacity, and working rhythm that fit your roadmap.",
	icon: ICON_NAME.TEAM,
	problems: [
		{
			title: "Your roadmap needs more delivery capacity",
			body: "A growing backlog can stretch your current team, especially when new features and existing product maintenance compete for attention.",
		},
		{
			title: "The next phase needs a different skill mix",
			body: "A product may need frontend, backend, mobile, and QA support at different stages. The useful team structure follows the work.",
		},
		{
			title: "You want continuity alongside your own team",
			body: "A longer-running roadmap benefits from clear ownership, shared context, and a working rhythm that fits your organization.",
		},
	],
	deliverables: [
		{
			title: "A squad shaped around your roadmap",
			body: "Agree on frontend, backend, mobile, and QA roles, capacity, and responsibilities in the proposal. The team mix depends on your needs and availability.",
		},
		{
			title: "Practical onboarding",
			body: "Plan access, codebase context, architecture, delivery conventions, and the first priorities before work begins.",
		},
		{
			title: "An agreed monthly cadence",
			body: "Set a rhythm for planning, progress reviews, demonstrations, and reporting that works with your internal product owner.",
		},
		{
			title: "Continuity and handover",
			body: "Keep decisions and work documented, with repository access, knowledge transfer, and transition responsibilities agreed for the engagement.",
		},
	],
	stack: [
		{
			group: "Roles to discuss",
			items: [
				"Frontend development",
				"Backend development",
				"Mobile development",
				"QA",
			],
		},
		{
			group: "Working together",
			items: [
				"Your backlog",
				"Shared repositories",
				"Code review",
				"Agreed delivery cadence",
			],
		},
		{
			group: "Engagement setup",
			items: [
				"Monthly capacity",
				"Onboarding plan",
				"NDA and IP terms",
				"Handover plan",
			],
		},
	],
	industries: [...INDUSTRY_SLUGS],
	faqs: [
		{
			question: "How does the monthly engagement work?",
			answer:
				"We agree on the roles, monthly capacity, responsibilities, commercial terms, and any minimum commitment in a written proposal. Pricing depends on that scope; there is no fixed package or team size assumed before the conversation.",
		},
		{
			question: "Who owns the roadmap and sets priorities?",
			answer:
				"Your company retains product direction and backlog priorities. We agree on a product owner or other decision maker on your side, and our team works with that person to plan and review delivery.",
		},
		{
			question: "Which roles can be included?",
			answer:
				"The proposed team can include frontend, backend, mobile, and QA roles, subject to the work, required experience, and availability. Capacity and any changes to the squad are agreed in advance rather than assumed.",
		},
		{
			question: "How do onboarding and progress reviews work?",
			answer:
				"We agree on access, codebase orientation, working conventions, and the first priorities during onboarding. Planning meetings, demonstrations, progress reporting, and communication hours are then set around a cadence both teams can support.",
		},
		{
			question: "Can we agree on an NDA and intellectual property handover?",
			answer:
				"Yes. Confidentiality, access boundaries, intellectual property ownership, existing materials, and handover responsibilities are addressed in the engagement agreement. Repository access and documentation are planned around those terms.",
		},
		{
			question: "Can we change capacity or end the engagement?",
			answer:
				"Capacity changes, replacement or transition arrangements, the notice period, and any remaining commitments are agreed in the proposal and contract. A handover plan helps your team retain the context and work when the engagement changes or ends.",
		},
	],
};
