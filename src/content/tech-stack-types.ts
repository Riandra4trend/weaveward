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
	REACT_QUERY: "reactquery",
	THREE_JS: "threedotjs",
	NODE_JS: "nodedotjs",
	FASTIFY: "fastify",
	HONO: "hono",
	SOCKET_IO: "socketdotio",
	ZOD: "zod",
	PYTHON: "python",
	FASTAPI: "fastapi",
	PYDANTIC: "pydantic",
	SQLALCHEMY: "sqlalchemy",
	GO: "go",
	KOTLIN: "kotlin",
	VITEST: "vitest",
	PYTEST: "pytest",
	CLOUDFLARE: "cloudflare",
	DIGITALOCEAN: "digitalocean",
	VERCEL: "vercel",
	SUPABASE: "supabase",
	DOCKER: "docker",
	POSTGRESQL: "postgresql",
	SQLITE: "sqlite",
	DUCKDB: "duckdb",
	NATS: "natsdotio",
	MINIO: "minio",
	DRIZZLE: "drizzle",
	NGINX: "nginx",
	PROMETHEUS: "prometheus",
	OPENTELEMETRY: "opentelemetry",
	GITHUB: "github",
	GITHUB_ACTIONS: "githubactions",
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
	SCIKIT_LEARN: "scikitlearn",
	YOLO: "yolo",
	MEDIAPIPE: "mediapipe",
	OPENCV: "opencv",
	ONNX: "onnx",
	NUMPY: "numpy",
	SCIPY: "scipy",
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
