import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TService,
} from "@/content/types";

export const aiSolutionsService: TService = {
	slug: SERVICE_SLUG.AI_SOLUTIONS,
	name: "AI solutions",
	headline: "AI with a job to do.",
	summary:
		"Practical AI applications that help your team find knowledge, understand documents, and automate work with evaluation and human oversight.",
	intro:
		"Start with a useful problem, not a model. We build AI into the workflows where it can help, then test the output against the standards your business actually needs.",
	icon: ICON_NAME.AI,
	problems: [
		{
			title: "Useful knowledge is hard to find",
			body: "Answers live across documents and tools, so people repeat research or ask the same questions again.",
		},
		{
			title: "Manual document work slows the team down",
			body: "Reading, classifying, and extracting information consumes time that could go to higher-value decisions.",
		},
		{
			title: "A promising AI demo is not a dependable tool",
			body: "Business use needs evaluation, access controls, understandable limitations, and a path for human review.",
		},
	],
	deliverables: [
		{
			title: "Knowledge assistants",
			body: "Search and ask questions across approved company documents, with source references and access boundaries.",
		},
		{
			title: "Document processing",
			body: "Extract and structure information from forms, receipts, and business documents, with review for uncertain results.",
		},
		{
			title: "Workflow copilots",
			body: "Help teams draft, classify, summarize, or prepare actions inside an existing process.",
		},
		{
			title: "AI pilots and evaluation",
			body: "A limited, measurable pilot with a relevant test set, quality criteria, and a decision about the next step.",
		},
	],
	stack: [
		{ group: "Models", items: ["LLM APIs", "Open-source models", "Python"] },
		{
			group: "Knowledge",
			items: ["RAG", "Vector search", "Document pipelines"],
		},
		{
			group: "Reliability",
			items: ["Evaluation datasets", "Human review", "Access controls"],
		},
	],
	industries: [
		INDUSTRY_SLUG.INSURANCE,
		INDUSTRY_SLUG.LOGISTICS,
		INDUSTRY_SLUG.HEALTHCARE,
		INDUSTRY_SLUG.EVENTS,
		INDUSTRY_SLUG.RETAIL,
	],
	faqs: [
		{
			question: "How do we know whether AI is right for our use case?",
			answer:
				"We look at the task, the available data, the consequences of mistakes, and the current cost of doing the work. A small pilot with agreed evaluation criteria helps determine whether AI offers a practical improvement.",
		},
		{
			question: "Can an assistant answer from our own documents?",
			answer:
				"Yes. A retrieval-based approach can use approved source material to inform answers and provide references. We still test answer quality and define what the assistant should do when the source material is insufficient.",
		},
		{
			question: "Will the AI always give the correct answer?",
			answer:
				"No. AI output can be incomplete or incorrect. We design evaluation, source grounding, validation, and human review around the risk of the task instead of treating generated output as automatically authoritative.",
		},
		{
			question: "Can we control where our data goes?",
			answer:
				"We review data sensitivity, provider terms, deployment options, and access requirements during discovery. The architecture and provider choice are agreed around those requirements before connecting business data.",
		},
	],
};
