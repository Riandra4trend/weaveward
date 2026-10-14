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
	SHADCN_UI: "shadcnui",
	RADIX_UI: "radixui",
	REACT_QUERY: "reactquery",
	REACT_ROUTER: "reactrouter",
	THREE_JS: "threedotjs",
	MAPLIBRE: "maplibre",
	NODE_JS: "nodedotjs",
	NESTJS: "nestjs",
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
	BIOME: "biome",
	RUFF: "ruff",
	UV: "uv",
	PNPM: "pnpm",
	TURBOREPO: "turborepo",
	CLOUDFLARE: "cloudflare",
	DIGITALOCEAN: "digitalocean",
	NETLIFY: "netlify",
	SUPABASE: "supabase",
	DOCKER: "docker",
	POSTGRESQL: "postgresql",
	SQLITE: "sqlite",
	DUCKDB: "duckdb",
	CLICKHOUSE: "clickhouse",
	REDIS: "redis",
	APACHE_PARQUET: "apacheparquet",
	NATS: "natsdotio",
	TEMPORAL: "temporal",
	DRIZZLE: "drizzle",
	PRISMA: "prisma",
	NGINX: "nginx",
	CADDY: "caddy",
	KEYCLOAK: "keycloak",
	FFMPEG: "ffmpeg",
	PROMETHEUS: "prometheus",
	GRAFANA: "grafana",
	OPENTELEMETRY: "opentelemetry",
	GITHUB_ACTIONS: "githubactions",
	TRIVY: "trivy",
	GOOGLE_GEMINI: "googlegemini",
	CLAUDE: "claude",
	QWEN: "qwen",
	OPENROUTER: "openrouter",
	META: "meta",
	OLLAMA: "ollama",
	VLLM: "vllm",
	LANGCHAIN: "langchain",
	HUGGING_FACE: "huggingface",
	PYTORCH: "pytorch",
	NVIDIA: "nvidia",
	SCIKIT_LEARN: "scikitlearn",
	MLFLOW: "mlflow",
	YOLO: "yolo",
	MEDIAPIPE: "mediapipe",
	OPENCV: "opencv",
	PADDLEPADDLE: "paddlepaddle",
	ONNX: "onnx",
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
