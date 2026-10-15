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
		icon: TECH_ICON.AWS,
		aliases: ["Amazon Web Services", "AWS CDK"],
		evidence:
			"Cloud Platform Kit: AWS CDK stacks for Asia Pacific (Jakarta) with ECS on Fargate, RDS for PostgreSQL, CloudFront, WAF, KMS and CloudWatch, synthesized and tested offline but not deployed",
	},
	{
		name: "Netlify",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.NETLIFY,
		evidence: "Hosting for the IT Skill Meter web app",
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
		name: "ClickHouse",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.CLICKHOUSE,
		evidence: "Event and metric storage in Store & Workforce Vision",
	},
	{
		name: "Redis",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.REDIS,
		evidence: "Continuum",
	},
	{
		name: "Chroma",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.CHROMA,
		aliases: ["ChromaDB"],
		evidence: "Football Coach AI and IT Skill Meter",
	},
	{
		name: "Apache Parquet",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.APACHE_PARQUET,
		aliases: ["Parquet"],
		evidence: "The Asset Health Monitor data lake, partitioned by day",
	},
	{
		name: "SeaweedFS",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.SEAWEEDFS,
		evidence:
			"S3-compatible object storage in Claim Triage, Store & Workforce Vision and Spatial Digital Twin",
	},
	{
		name: "NATS",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.NATS,
		aliases: ["NATS.io"],
		evidence: "Store & Workforce Vision",
	},
	{
		name: "Temporal",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.TEMPORAL,
		evidence:
			"An optional orchestrator for the Claim Triage pipeline, beside its database job queue",
	},
	{
		name: "Drizzle ORM",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.DRIZZLE,
		aliases: ["Drizzle"],
		evidence: "Finly, Ledger & Reconciliation and this website's D1 schema",
	},
	{
		name: "Prisma",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.PRISMA,
		evidence: "Continuum API",
	},
	{
		name: "Nginx",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.NGINX,
		evidence:
			"Web containers for Claim Triage, Logistics Intelligent and Store & Workforce Vision, and web container definitions, not yet run, in Mining Fatigue Guard, Rock & Coal Field Scanner and Call Quality AI",
	},
	{
		name: "Caddy",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.CADDY,
		evidence: "The Spatial Digital Twin Compose stack",
	},
	{
		name: "Keycloak",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.KEYCLOAK,
		evidence: "Sign-in for Store & Workforce Vision and Claim Triage",
	},
	{
		name: "FFmpeg",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.FFMPEG,
		evidence: "Camera video handling in Store & Workforce Vision",
	},
	{
		name: "Prometheus",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.PROMETHEUS,
		evidence:
			"The Model Gateway & Evals metrics endpoint, and the local observability stack in Cloud Platform Kit, validated but not yet run",
	},
	{
		name: "Grafana",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.GRAFANA,
		evidence:
			"The local observability stack in Cloud Platform Kit, validated but not yet run",
	},
	{
		name: "OpenTelemetry",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.OPENTELEMETRY,
		evidence:
			"Traces and metrics from the Cloud Platform Kit reference service",
	},
	{
		name: "GitHub Actions",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.GITHUB_ACTIONS,
		evidence:
			"CI for this website, Mining Fatigue Guard, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot, Ledger & Reconciliation, Model Gateway & Evals, Call Quality AI and Cloud Platform Kit, plus the gated Cloud Platform Kit deploy workflows",
	},
	{
		name: "Trivy",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.TRIVY,
		evidence:
			"Image scanning in the gated Cloud Platform Kit deploy workflows, which have not yet deployed",
	},
];
