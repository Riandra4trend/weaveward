import { TECH_GROUP_ID, TECH_ICON, type TTechItem } from "./tech-stack-types";

export const CLOUD_TECH: readonly TTechItem[] = [
	{
		name: "Cloudflare",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.CLOUDFLARE,
		evidence: "This website runs on Cloudflare Workers with a D1 database",
	},
	{
		name: "DigitalOcean",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.DIGITALOCEAN,
		evidence: "Confirmed by the owner",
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
			"RAG Finance, Football Coach AI, Claim Triage, Logistics Intelligent and CVAT Ball Auto-Labelling",
	},
	{
		name: "PostgreSQL",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.POSTGRESQL,
		aliases: ["Postgres", "pgvector", "PostGIS"],
		evidence:
			"pgvector in RAG Finance and Claim Triage, PostGIS in Logistics Intelligent, and Football Coach AI, Store & Workforce Vision and Spatial Digital Twin",
	},
	{
		name: "SQLite",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.SQLITE,
		evidence:
			"AI Customer Service and the Store & Workforce Vision edge outbox",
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
		evidence: "Finly and this website's D1 schema",
	},
	{
		name: "Nginx",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.NGINX,
		evidence:
			"Web containers for Claim Triage, Logistics Intelligent and Store & Workforce Vision",
	},
	{
		name: "GitHub",
		group: TECH_GROUP_ID.CLOUD,
		icon: TECH_ICON.GITHUB,
		evidence: "Source hosting for every portfolio project",
	},
];
