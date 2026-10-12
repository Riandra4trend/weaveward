export const TECH_GROUP_ID = {
	ENGINEERING: "engineering",
	CLOUD: "cloud",
	AI: "ai",
} as const;

export type TTechGroupId = (typeof TECH_GROUP_ID)[keyof typeof TECH_GROUP_ID];

export const TECH_ICON = {
	TYPESCRIPT: "typescript",
	REACT: "react",
	NEXT_JS: "nextdotjs",
	EXPO: "expo",
	FLUTTER: "flutter",
	VITE: "vite",
	TAILWIND_CSS: "tailwindcss",
	THREE_JS: "threedotjs",
	NODE_JS: "nodedotjs",
	FASTIFY: "fastify",
	SOCKET_IO: "socketdotio",
	ZOD: "zod",
	PYTHON: "python",
	FASTAPI: "fastapi",
	SQLALCHEMY: "sqlalchemy",
	GO: "go",
	KOTLIN: "kotlin",
	CLOUDFLARE: "cloudflare",
	DIGITALOCEAN: "digitalocean",
	VERCEL: "vercel",
	SUPABASE: "supabase",
	DOCKER: "docker",
	POSTGRESQL: "postgresql",
	SQLITE: "sqlite",
	NATS: "natsdotio",
	MINIO: "minio",
	DRIZZLE: "drizzle",
	NGINX: "nginx",
	GITHUB: "github",
	GOOGLE_GEMINI: "googlegemini",
	CLAUDE: "claude",
	DEEPSEEK: "deepseek",
	QWEN: "qwen",
	MISTRAL_AI: "mistralai",
	OPENROUTER: "openrouter",
	META: "meta",
	OLLAMA: "ollama",
	LANGCHAIN: "langchain",
	HUGGING_FACE: "huggingface",
	PYTORCH: "pytorch",
	YOLO: "yolo",
	OPENCV: "opencv",
	ONNX: "onnx",
	NUMPY: "numpy",
} as const;

export type TTechIcon = (typeof TECH_ICON)[keyof typeof TECH_ICON];

export type TTechItem = {
	name: string;
	group: TTechGroupId;
	evidence: string;
	icon?: TTechIcon;
	aliases?: readonly string[];
};

export type TTechStackGroup = {
	id: TTechGroupId;
	label: string;
	items: readonly TTechItem[];
};
