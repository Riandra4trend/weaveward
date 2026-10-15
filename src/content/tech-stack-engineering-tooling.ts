import { TECH_GROUP_ID, TECH_ICON, type TTechItem } from "./tech-stack-types";

export const ENGINEERING_TOOLING_TECH: readonly TTechItem[] = [
	{
		name: "Playwright",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.PLAYWRIGHT,
		evidence:
			"End-to-end tests in Finly, Football Coach AI, AI Customer Service, Trayek Bus Booking, Ledger & Reconciliation, Model Gateway & Evals, Clinic Queue and Cloud Platform Kit, screenshot capture in Mining Haul Dispatch, Mining Fatigue Guard, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot and Call Quality AI, and this website's browser checks",
	},
	{
		name: "Vitest",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.VITEST,
		evidence:
			"Mining Haul Dispatch, Mining Fatigue Guard, Trayek Bus Booking, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot, Ledger & Reconciliation, Model Gateway & Evals, Call Quality AI, Clinic Queue, Cloud Platform Kit and this website",
	},
	{
		name: "pytest",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.PYTEST,
		evidence:
			"Mining Haul Dispatch, Mining Fatigue Guard, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot and Call Quality AI",
	},
	{
		name: "Biome",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.BIOME,
		evidence:
			"Linting and formatting in Mining Haul Dispatch, Mining Fatigue Guard, Trayek Bus Booking, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot, Ledger & Reconciliation, Model Gateway & Evals, Call Quality AI, Clinic Queue, Cloud Platform Kit and this website",
	},
	{
		name: "Ruff",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.RUFF,
		evidence:
			"Python linting in AI Customer Service, Venue & Decor Visualizer, Mining Haul Dispatch, Mining Fatigue Guard, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot and Call Quality AI",
	},
	{
		name: "uv",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.UV,
		evidence:
			"Python environments in AI Customer Service, Mining Haul Dispatch, Mining Fatigue Guard, Rock & Coal Field Scanner, Asset Health Monitor, Text-to-SQL Copilot and Call Quality AI",
	},
	{
		name: "pnpm",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.PNPM,
		evidence:
			"Workspaces in Finly, Continuum and Rukisa, and the AI Customer Service frontend",
	},
	{
		name: "Turborepo",
		group: TECH_GROUP_ID.ENGINEERING,
		icon: TECH_ICON.TURBOREPO,
		evidence: "The Finly and Continuum monorepos",
	},
];
