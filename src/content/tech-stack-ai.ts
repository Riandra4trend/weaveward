import { TECH_GROUP_ID, TECH_ICON, type TTechItem } from "./tech-stack-types";

export const AI_TECH: readonly TTechItem[] = [
	{
		name: "Google Gemini",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.GOOGLE_GEMINI,
		aliases: ["Gemini"],
		evidence:
			"AI Customer Service, Football Coach AI, Venue & Decor Visualizer, Claim Triage, Finly, RAG Finance and a simulator-tested provider adapter in Model Gateway & Evals",
	},
	{
		name: "OpenAI",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.OPENAI,
		evidence:
			"OpenAI-compatible APIs in RAG Finance and Finly, and OpenAI-compatible adapters, not yet run against a live model, in Model Gateway & Evals, Text-to-SQL Copilot and Call Quality AI",
	},
	{
		name: "Anthropic Claude",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.CLAUDE,
		aliases: ["Claude", "Anthropic"],
		evidence:
			"RAG Finance, Finly and a simulator-tested provider adapter in Model Gateway & Evals",
	},
	{
		name: "Qwen",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.QWEN,
		evidence:
			"RAG Finance model providers and the self-hosted model option in Claim Triage",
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
		evidence:
			"IT Skill Meter and a simulator-tested provider adapter in Model Gateway & Evals",
	},
	{
		name: "vLLM",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.VLLM,
		evidence: "Serves the optional self-hosted Qwen model in Claim Triage",
	},
	{
		name: "LiteLLM",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.LITELLM,
		evidence:
			"Gemini calls in Claim Triage and Store & Workforce Vision, and an optional integration in Logistics Intelligent",
	},
	{
		name: "Whisper",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.OPENAI,
		aliases: ["faster-whisper"],
		evidence: "faster-whisper speech recognition in Call Quality AI",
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
			"Model sources for Venue & Decor Visualizer, RAG Finance, AI Customer Service and Call Quality AI",
	},
	{
		name: "PyTorch",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.PYTORCH,
		aliases: ["Torch"],
		evidence: "CVAT Ball Auto-Labelling",
	},
	{
		name: "NVIDIA CUDA",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.NVIDIA,
		aliases: ["CUDA"],
		evidence:
			"GPU images for CVAT Ball Auto-Labelling and Store & Workforce Vision, and the optional GPU workers in Spatial Digital Twin",
	},
	{
		name: "scikit-learn",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.SCIKIT_LEARN,
		aliases: ["sklearn"],
		evidence:
			"Isolation Forest, PCA and k-means in Asset Health Monitor, and the Rock & Coal Field Scanner texture classifier exported to ONNX",
	},
	{
		name: "LightGBM",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.LIGHTGBM,
		evidence:
			"ETA corrections and demand forecasts in Logistics Intelligent, and an optional model in Claim Triage",
	},
	{
		name: "MLflow",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.MLFLOW,
		evidence: "The Store & Workforce Vision model pipeline",
	},
	{
		name: "Ultralytics YOLO",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.YOLO,
		aliases: ["YOLO", "Ultralytics"],
		evidence: "CVAT Ball Auto-Labelling",
	},
	{
		name: "MediaPipe",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.MEDIAPIPE,
		evidence: "Face Landmarker in the Mining Fatigue Guard cab agent",
	},
	{
		name: "OpenCV",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.OPENCV,
		evidence:
			"Store & Workforce Vision, Claim Triage, Spatial Digital Twin, Venue & Decor Visualizer, CVAT Ball Auto-Labelling and Mining Fatigue Guard",
	},
	{
		name: "PaddleOCR",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.PADDLEPADDLE,
		aliases: ["PaddleOCR-VL"],
		evidence: "An optional document model in Claim Triage",
	},
	{
		name: "ONNX Runtime",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.ONNX,
		aliases: ["ONNX"],
		evidence:
			"Venue & Decor Visualizer, RAG Finance, Spatial Digital Twin, Rock & Coal Field Scanner and the Mining Fatigue Guard phone detector",
	},
	{
		name: "SciPy",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.SCIPY,
		evidence:
			"HiGHS linear programming in Mining Haul Dispatch, extreme-value fits in Asset Health Monitor and coal calibration in Rock & Coal Field Scanner",
	},
	{
		name: "Google OR-Tools",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.GOOGLE_OR_TOOLS,
		aliases: ["OR-Tools"],
		evidence:
			"Route planning in Logistics Intelligent and the layout optimiser in Spatial Digital Twin",
	},
	{
		name: "Tesseract OCR",
		group: TECH_GROUP_ID.AI,
		icon: TECH_ICON.TESSERACT,
		aliases: ["Tesseract"],
		evidence: "RAG Finance and Finly receipt capture",
	},
];
