import {
	ICON_NAME,
	INDUSTRY_SLUG,
	SERVICE_SLUG,
	type TService,
} from "@/content/types";

export const computerVisionService: TService = {
	slug: SERVICE_SLUG.COMPUTER_VISION,
	name: "Computer vision",
	headline: "Make visual information useful.",
	summary:
		"Computer vision systems that turn images and video into structured signals for operations, inspection, monitoring, and human-reviewed decisions.",
	intro:
		"Cameras and images can tell you more than what happened. We build vision systems that surface relevant events and connect those signals to the people who need to act.",
	icon: ICON_NAME.VISION,
	problems: [
		{
			title: "Visual review depends on manual attention",
			body: "Monitoring footage and inspecting images can be repetitive, with important moments easy to miss.",
		},
		{
			title: "Camera footage stays disconnected from operations",
			body: "A video feed records activity but rarely provides the structured information needed for reporting.",
		},
		{
			title: "A model must work in your real environment",
			body: "Lighting, camera position, object variation, and operational constraints all affect what a system can reliably detect.",
		},
	],
	deliverables: [
		{
			title: "Video analytics and monitoring",
			body: "Detect defined events, count objects, and produce useful signals from suitable camera streams.",
		},
		{
			title: "Visual inspection workflows",
			body: "Assist review of products, assets, or damage with detections that can be checked by a person.",
		},
		{
			title: "Labelling and model pipelines",
			body: "Prepare representative data, annotation workflows, and evaluation sets for a specific vision task.",
		},
		{
			title: "Operational vision dashboards",
			body: "Connect detections to alerts, searchable events, and reporting with appropriate retention controls.",
		},
	],
	stack: [
		{ group: "Models", items: ["Python", "PyTorch", "Object detection"] },
		{ group: "Data", items: ["OpenCV", "CVAT", "Video pipelines"] },
		{
			group: "Deployment",
			items: ["Edge processing", "Cloud inference", "Operational dashboards"],
		},
	],
	industries: [
		INDUSTRY_SLUG.RETAIL,
		INDUSTRY_SLUG.MANUFACTURING,
		INDUSTRY_SLUG.INSURANCE,
		INDUSTRY_SLUG.LOGISTICS,
	],
	faqs: [
		{
			question: "Can you use our existing CCTV cameras?",
			answer:
				"Potentially. We review stream access, resolution, frame rate, camera placement, and the task to detect. A sample evaluation helps establish whether the existing cameras provide the information the model needs.",
		},
		{
			question: "How accurate will the system be?",
			answer:
				"Accuracy depends on the task and the environment. We use representative test data, agree on measures such as missed events and false alerts, and validate performance in a pilot before making deployment decisions.",
		},
		{
			question: "Can computer vision run on-site?",
			answer:
				"An edge deployment can be considered when latency, connectivity, or data handling requirements favor on-site processing. We assess the hardware and workload alongside cloud and hybrid options.",
		},
		{
			question: "How do you handle privacy in video projects?",
			answer:
				"We plan data minimization, access restrictions, retention, and review responsibilities with your organization. The intended purpose and necessary permissions should be established before collecting or connecting footage.",
		},
	],
};
