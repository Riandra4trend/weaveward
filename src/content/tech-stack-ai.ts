import { TECH_GROUP_ID, TECH_ICON, type TTechItem } from "./tech-stack-types";

export const AI_TECH: readonly TTechItem[] = [
	{
		name: "Google Gemini",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.GOOGLE_GEMINI,
		aliases: ["Gemini"],
		evidence:
			"AI Customer Service, Football Coach AI, Venue & Decor Visualizer, Claim Triage, Finly and RAG Finance",
	},
	{
		name: "OpenAI",
		group: TECH_GROUP_ID.AI,
		evidence: "OpenAI-compatible APIs in RAG Finance and Finly",
	},
	{
		name: "Anthropic Claude",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.CLAUDE,
		aliases: ["Claude", "Anthropic"],
		evidence: "RAG Finance and Finly",
	},
	{
		name: "DeepSeek",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.DEEPSEEK,
		evidence: "RAG Finance model providers",
	},
	{
		name: "Qwen",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.QWEN,
		evidence:
			"RAG Finance model providers and the self-hosted model option in Claim Triage",
	},
	{
		name: "Mistral AI",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.MISTRAL_AI,
		aliases: ["Mistral"],
		evidence: "RAG Finance model providers",
	},
	{
		name: "Groq",
		group: TECH_GROUP_ID.AI,
		evidence: "RAG Finance model providers",
	},
	{
		name: "OpenRouter",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.OPENROUTER,
		evidence: "RAG Finance model providers",
	},
	{
		name: "Meta Llama",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.META,
		aliases: ["Llama"],
		evidence: "IT Skill Meter, served through Ollama",
	},
	{
		name: "Ollama",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.OLLAMA,
		evidence: "IT Skill Meter",
	},
	{
		name: "LangChain",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.LANGCHAIN,
		evidence: "IT Skill Meter",
	},
	{
		name: "Hugging Face",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.HUGGING_FACE,
		evidence:
			"Model sources for Venue & Decor Visualizer, RAG Finance and AI Customer Service",
	},
	{
		name: "PyTorch",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.PYTORCH,
		aliases: ["Torch"],
		evidence: "CVAT Ball Auto-Labelling",
	},
	{
		name: "Ultralytics YOLO",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.YOLO,
		aliases: ["YOLO", "Ultralytics"],
		evidence: "CVAT Ball Auto-Labelling",
	},
	{
		name: "OpenCV",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.OPENCV,
		evidence:
			"Store & Workforce Vision, Claim Triage, Spatial Digital Twin, Venue & Decor Visualizer and CVAT Ball Auto-Labelling",
	},
	{
		name: "ONNX Runtime",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.ONNX,
		aliases: ["ONNX"],
		evidence: "Venue & Decor Visualizer, RAG Finance and Spatial Digital Twin",
	},
	{
		name: "NumPy",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.NUMPY,
		evidence: "AI Customer Service and CVAT Ball Auto-Labelling",
	},
	{
		name: "Tesseract OCR",
		group: TECH_GROUP_ID.AI,
		aliases: ["Tesseract"],
		evidence: "RAG Finance and Finly receipt capture",
	},
];
