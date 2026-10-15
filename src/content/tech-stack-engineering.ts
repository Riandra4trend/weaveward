import { TECH_GROUP_ID, TECH_ICON, type TTechItem } from "./tech-stack-types";

export const ENGINEERING_TECH: readonly TTechItem[] = [
	{
		name: "TypeScript",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.TYPESCRIPT,
		evidence:
			"Finly, Football Coach AI, RAG Finance, AI Customer Service, Claim Triage, Mining Haul Dispatch, Mining Fatigue Guard, Trayek Bus Booking, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot, Ledger & Reconciliation, Model Gateway & Evals, Call Quality AI, Clinic Queue, Cloud Platform Kit and this website",
	},
	{
		name: "React",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.REACT,
		aliases: ["React.js", "ReactJS"],
		evidence:
			"AI Customer Service, Venue & Decor Visualizer, Logistics Intelligent, Store & Workforce Vision, Mining Haul Dispatch, Mining Fatigue Guard, Trayek Bus Booking, Asset Health Monitor, Text-to-SQL Copilot, Ledger & Reconciliation, Model Gateway & Evals, Call Quality AI, Clinic Queue, Cloud Platform Kit and this website",
	},
	{
		name: "Next.js",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.NEXT_JS,
		evidence: "Football Coach AI, RAG Finance, IT Skill Meter and this website",
	},
	{
		name: "React Native",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.REACT,
		evidence: "Finly mobile app and the Rock & Coal Field Scanner field app",
	},
	{
		name: "Expo",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.EXPO,
		evidence: "Finly mobile app and the Rock & Coal Field Scanner field app",
	},
	{
		name: "Flutter",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.FLUTTER,
		aliases: ["Dart"],
		evidence:
			"Logistics Intelligent driver app and the Spatial Digital Twin capture app",
	},
	{
		name: "Vite",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.VITE,
		evidence:
			"AI Customer Service, Venue & Decor Visualizer, Claim Triage, Store & Workforce Vision, Spatial Digital Twin, Mining Haul Dispatch, Mining Fatigue Guard, Trayek Bus Booking, Asset Health Monitor, Text-to-SQL Copilot, Ledger & Reconciliation, Model Gateway & Evals, Call Quality AI, Clinic Queue and Cloud Platform Kit",
	},
	{
		name: "Tailwind CSS",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.TAILWIND_CSS,
		aliases: ["Tailwind"],
		evidence:
			"Football Coach AI, RAG Finance, Claim Triage, Logistics Intelligent, Trayek Bus Booking, Ledger & Reconciliation, Model Gateway & Evals, Clinic Queue, Cloud Platform Kit and this website",
	},
	{
		name: "shadcn/ui",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.SHADCN_UI,
		evidence: "Continuum and RAG Finance",
	},
	{
		name: "Radix UI",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.RADIX_UI,
		aliases: ["Radix"],
		evidence: "Continuum, RAG Finance and Football Coach AI",
	},
	{
		name: "TanStack Query",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.REACT_QUERY,
		aliases: ["React Query"],
		evidence:
			"Mining Haul Dispatch, Mining Fatigue Guard, Trayek Bus Booking, Asset Health Monitor, Text-to-SQL Copilot, Ledger & Reconciliation, Model Gateway & Evals, Call Quality AI and Clinic Queue",
	},
	{
		name: "React Router",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.REACT_ROUTER,
		evidence:
			"AI Customer Service, Venue & Decor Visualizer, Logistics Intelligent, Claim Triage, Store & Workforce Vision, Mining Haul Dispatch, Trayek Bus Booking, Asset Health Monitor, Text-to-SQL Copilot, Ledger & Reconciliation, Model Gateway & Evals and Clinic Queue",
	},
	{
		name: "Zustand",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.ZUSTAND,
		evidence:
			"Client state in Finly, Venue & Decor Visualizer and Spatial Digital Twin",
	},
	{
		name: "three.js",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.THREE_JS,
		evidence: "Spatial Digital Twin and Venue & Decor Visualizer",
	},
	{
		name: "MapLibre",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.MAPLIBRE,
		aliases: ["MapLibre GL JS"],
		evidence: "Maps in Logistics Intelligent",
	},
	{
		name: "Node.js",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.NODE_JS,
		aliases: ["Node"],
		evidence:
			"Finly API, the Ledger & Reconciliation, Model Gateway & Evals, Clinic Queue and Cloud Platform Kit services, and this website",
	},
	{
		name: "NestJS",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.NESTJS,
		evidence: "Continuum API",
	},
	{
		name: "Fastify",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.FASTIFY,
		evidence: "Finly API",
	},
	{
		name: "Hono",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.HONO,
		evidence:
			"Trayek Bus Booking on Cloudflare Workers, and Ledger & Reconciliation, Model Gateway & Evals, Clinic Queue and the Cloud Platform Kit reference service on Node.js",
	},
	{
		name: "Socket.IO",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.SOCKET_IO,
		evidence: "Finly realtime updates",
	},
	{
		name: "Zod",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.ZOD,
		evidence:
			"Finly, Football Coach AI, Trayek Bus Booking, Ledger & Reconciliation, Model Gateway & Evals, Clinic Queue, Cloud Platform Kit and this website",
	},
	{
		name: "Python",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.PYTHON,
		evidence:
			"RAG Finance, Claim Triage, Store & Workforce Vision, Spatial Digital Twin, CVAT Ball Auto-Labelling, Mining Haul Dispatch, Mining Fatigue Guard, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot and Call Quality AI",
	},
	{
		name: "FastAPI",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.FASTAPI,
		evidence:
			"RAG Finance, Claim Triage, Logistics Intelligent, AI Customer Service, IT Skill Meter, Mining Haul Dispatch, Mining Fatigue Guard, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot and Call Quality AI",
	},
	{
		name: "Pydantic",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.PYDANTIC,
		evidence:
			"Mining Haul Dispatch, Mining Fatigue Guard, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot and Call Quality AI",
	},
	{
		name: "SQLAlchemy",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.SQLALCHEMY,
		evidence:
			"AI Customer Service, Venue & Decor Visualizer and the Mining Fatigue Guard central API",
	},
	{
		name: "Go",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.GO,
		aliases: ["Golang"],
		evidence: "Football Coach AI API",
	},
	{
		name: "Kotlin",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.KOTLIN,
		evidence:
			"Android modules in Finly and the Spatial Digital Twin capture app",
	},
];
