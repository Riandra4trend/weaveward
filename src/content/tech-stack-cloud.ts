import { TECH_GROUP_ID, TECH_ICON, type TTechItem } from "./tech-stack-types";

export const CLOUD_TECH: readonly TTechItem[] = [
	{
		name: "Cloudflare",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.CLOUDFLARE,
		evidence:
			"This website runs on Cloudflare Workers with a D1 database, and Trayek Bus Booking is built on Workers, Durable Objects and D1",
	},
	{
		name: "DigitalOcean",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.DIGITALOCEAN,
		evidence: "Confirmed by the owner",
	},
	{
		name: "AWS",
		group: TECH_GROUP_ID.CLOUD,
		aliases: ["Amazon Web Services", "AWS CDK"],
		evidence:
			"Cloud Platform Kit: AWS CDK stacks for Asia Pacific (Jakarta) with ECS on Fargate, RDS for PostgreSQL, CloudFront, WAF, KMS and CloudWatch, synthesized and tested offline but not deployed",
	},
	{
		name: "Vercel",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.VERCEL,
		evidence: "Finly deployment configuration",
	},
	{
		name: "Supabase",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.SUPABASE,
		evidence: "IT Skill Meter",
	},
	{
		name: "Docker",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.DOCKER,
		evidence:
			"RAG Finance, Football Coach AI, Claim Triage, Logistics Intelligent and CVAT Ball Auto-Labelling, plus Dockerfiles and Compose files, validated but not yet built, in Mining Haul Dispatch, Mining Fatigue Guard, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot, Ledger & Reconciliation, Model Gateway & Evals, Call Quality AI, Clinic Queue and Cloud Platform Kit",
	},
	{
		name: "PostgreSQL",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.POSTGRESQL,
		aliases: ["Postgres", "pgvector", "PostGIS", "PGlite"],
		evidence:
			"pgvector in RAG Finance and Claim Triage, PostGIS in Logistics Intelligent, PGlite in Ledger & Reconciliation, RDS for PostgreSQL in Cloud Platform Kit, and Football Coach AI, Store & Workforce Vision and Spatial Digital Twin",
	},
	{
		name: "SQLite",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.SQLITE,
		evidence:
			"AI Customer Service, the Store & Workforce Vision edge outbox, Mining Fatigue Guard, Rock & Coal Field Scanner, Model Gateway & Evals, Call Quality AI, Clinic Queue and the Trayek Bus Booking Durable Objects",
	},
	{
		name: "DuckDB",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.DUCKDB,
		evidence:
			"Asset Health Monitor's warehouse over a Parquet lake and the Text-to-SQL Copilot retail warehouse",
	},
	{
		name: "Chroma",
		group: TECH_GROUP_ID.CLOUD,
		aliases: ["ChromaDB"],
		evidence: "Football Coach AI and IT Skill Meter",
	},
	{
		name: "NATS",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.NATS,
		aliases: ["NATS.io"],
		evidence: "Store & Workforce Vision",
	},
	{
		name: "MinIO",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.MINIO,
		evidence: "Football Coach AI object storage",
	},
	{
		name: "Drizzle ORM",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.DRIZZLE,
		aliases: ["Drizzle"],
		evidence: "Finly, Ledger & Reconciliation and this website's D1 schema",
	},
	{
		name: "Nginx",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.NGINX,
		evidence:
			"Web containers for Claim Triage, Logistics Intelligent and Store & Workforce Vision, and web container definitions, not yet run, in Mining Fatigue Guard, Rock & Coal Field Scanner and Call Quality AI",
	},
	{
		name: "Prometheus",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.PROMETHEUS,
		evidence:
			"The Model Gateway & Evals metrics endpoint, and the local observability stack in Cloud Platform Kit, validated but not yet run",
	},
	{
		name: "OpenTelemetry",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.OPENTELEMETRY,
		evidence:
			"Traces and metrics from the Cloud Platform Kit reference service",
	},
	{
		name: "GitHub",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.GITHUB,
		evidence: "Source hosting for every portfolio project",
	},
	{
		name: "GitHub Actions",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.GITHUB_ACTIONS,
		evidence:
			"CI for this website, Mining Fatigue Guard, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot, Ledger & Reconciliation, Model Gateway & Evals, Call Quality AI and Cloud Platform Kit, plus the gated Cloud Platform Kit deploy workflows",
	},
];
