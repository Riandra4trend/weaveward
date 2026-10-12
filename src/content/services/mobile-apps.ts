import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TService,
} from "@/content/types";

export const mobileAppsService: TService = {
	slug: SERVICE_SLUG.MOBILE_APPS,
	name: "Mobile apps",
	headline: "Useful experiences. Wherever work happens.",
	summary:
		"Mobile applications for customers and field teams, designed around everyday tasks, thoughtful interactions, and connected business systems.",
	intro:
		"Give your customers and your team the tools they need in their hands. We design mobile experiences that make important tasks feel simple, on the move or at the desk.",
	icon: ICON_NAME.MOBILE,
	problems: [
		{
			title: "Your customers expect access on the move",
			body: "A desktop workflow is not always the right fit for repeat purchases, bookings, account access, and timely updates.",
		},
		{
			title: "Field work depends on paper and messages",
			body: "Tasks, photographs, and reporting can get lost when a team moves between locations and disconnected conversations.",
		},
		{
			title: "An app idea needs a practical first release",
			body: "A clear feature set and a considered platform choice help you avoid building more than users need.",
		},
	],
	deliverables: [
		{
			title: "Customer mobile applications",
			body: "Account access, bookings, membership, and ordering journeys built around the tasks customers return to.",
		},
		{
			title: "Field team tools",
			body: "Task assignment, checklists, evidence capture, and status updates that connect back to your operations.",
		},
		{
			title: "Offline-capable workflows",
			body: "Local data capture and controlled synchronization for agreed tasks in places with intermittent connectivity.",
		},
		{
			title: "Connected app ecosystems",
			body: "A mobile interface, administrative dashboard, and APIs that work together as one product.",
		},
	],
	stack: [
		{ group: "Applications", items: ["Flutter", "React Native", "TypeScript"] },
		{
			group: "Connections",
			items: ["REST APIs", "Push notifications", "Device capabilities"],
		},
		{ group: "Release", items: ["iOS", "Android", "App store preparation"] },
	],
	industries: [
		INDUSTRY_SLUG.RETAIL,
		INDUSTRY_SLUG.LOGISTICS,
		INDUSTRY_SLUG.HEALTHCARE,
		INDUSTRY_SLUG.EVENTS,
	],
	faqs: [
		{
			question: "Do we need separate iOS and Android applications?",
			answer:
				"Not necessarily. A cross-platform approach can share much of the application code, while native development may suit demanding device or performance requirements. We compare the options against your users, budget, and feature needs.",
		},
		{
			question: "Can the application work without an internet connection?",
			answer:
				"Selected workflows can be designed to work offline. We agree on which data is stored on the device, how changes synchronize, and what happens when records conflict. Some features still require a connection.",
		},
		{
			question: "Can you help prepare an app store release?",
			answer:
				"We can include release preparation, device testing, and submission support in the project scope. Your organization retains ownership of its store accounts, and final approval remains with the platform.",
		},
		{
			question: "Can you improve an existing mobile application?",
			answer:
				"Yes. We first review the codebase, architecture, crash reports, and key user journeys. From there, we recommend a targeted improvement plan or a rebuild when the existing foundation makes that more practical.",
		},
	],
};
