// One entry per generated project cover. `layout` is "browser" (one 1440x900
// screen in a window titled `title`), "phones" (three 390x844 screens) or
// "devices" (a laptop window titled `title`, a tablet and a phone, taking a
// 1440x900, an 820x1180 and a 390x844 screen in that order). Captures are
// resized to their screen's width; one taller than its screen fails the run,
// and a shorter one is filled below with its own page colour (a browser window
// shrinks instead). A screen is either `image`, a reviewed capture already
// published under public/work/<slug>/, or `html`, a designed screen in
// ./screens/ drawn from the product's own layout and design tokens with
// synthetic demo data, rendered at its screen's exact size. `accent` tints
// the backdrop; `tone: "dark"` deepens it, and `chrome: "dark"` darkens the
// browser bar for dark interfaces.
//
// Artly is absent on purpose: its cover is an architecture diagram supplied
// with the study, and no application capture or source checkout exists here.

export const covers = [
	{
		slug: "ai-customer-service-platform",
		layout: "browser",
		title: "Customer Service Platform · Conversations",
		accent: "#1f5c45",
		screens: [{ html: "ai-customer-service-platform.html" }],
	},
	{
		slug: "ai-venue-event-decor-visualizer",
		layout: "browser",
		title: "Venue & Decor Visualizer · Venue & preview",
		accent: "#9f1239",
		screens: [{ html: "ai-venue-event-decor-visualizer.html" }],
	},
	{
		slug: "ai-video-clipper",
		layout: "browser",
		title: "AI Video Clipper · Review report",
		accent: "#d4a000",
		screens: [{ html: "ai-video-clipper.html" }],
	},
	{
		slug: "ball-auto-labelling-cvat",
		layout: "browser",
		title: "CVAT · Annotation job",
		accent: "#00a000",
		screens: [{ html: "ball-auto-labelling-cvat.html" }],
	},
	{
		slug: "call-quality-assurance-ai",
		layout: "browser",
		title: "Call Quality AI · Call review",
		accent: "#0e7490",
		screens: [{ image: "screen-2.png" }],
	},
	{
		slug: "clinic-queue-appointments",
		layout: "browser",
		title: "Clinic Queue · Waiting-room TV",
		accent: "#0f766e",
		screens: [{ image: "screen-1.png" }],
	},
	{
		slug: "cloud-platform-kit-aws-jakarta",
		layout: "browser",
		title: "Cloud Platform Kit · Architecture",
		accent: "#0284c7",
		screens: [{ image: "screen-2.png" }],
	},
	{
		slug: "competition-management-system",
		layout: "browser",
		title: "Competition Management System · Instance setup",
		accent: "#47a03b",
		screens: [{ html: "competition-management-system.html" }],
	},
	{
		slug: "continuum-knowledge-resilience",
		layout: "browser",
		title: "Continuum · Overview",
		accent: "#0c2823",
		screens: [{ html: "continuum-knowledge-resilience.html" }],
	},
	{
		slug: "digital-wedding-invitation-generator",
		layout: "phones",
		accent: "#8c2f39",
		screens: [
			{ image: "invitation-istana-angsa-cover.png" },
			{ image: "invitation-bali-klasik-cover.png" },
			{ image: "invitation-istana-angsa-opened.png" },
		],
	},
	{
		slug: "finance-tax-regulatory-research-assistant",
		layout: "browser",
		title: "RAG Finance · Research chat",
		accent: "#155b60",
		screens: [{ html: "finance-tax-regulatory-research-assistant.html" }],
	},
	{
		slug: "finly-personal-finance-split-bill-app",
		layout: "phones",
		accent: "#4bd889",
		screens: [
			{ image: "screen-2.png" },
			{ image: "screen-1.png" },
			{ image: "screen-3.png" },
		],
	},
	{
		slug: "football-coach-ai",
		layout: "browser",
		title: "Football Coach AI · AI coach",
		accent: "#1a6b3c",
		screens: [{ html: "football-coach-ai.html" }],
	},
	{
		slug: "it-skill-meter-ai-interview-practice",
		layout: "browser",
		title: "IT Skill Meter · Hasil interview",
		accent: "#e6545f",
		screens: [{ html: "it-skill-meter-ai-interview-practice.html" }],
	},
	{
		slug: "last-mile-delivery-fleet-optimization",
		layout: "browser",
		title: "Logistics Intelligent · Control tower",
		accent: "#2563eb",
		screens: [{ html: "last-mile-delivery-fleet-optimization.html" }],
	},
	{
		slug: "llm-gateway-evaluation-platform",
		layout: "browser",
		title: "Model Gateway & Evals · Overview",
		accent: "#6d28d9",
		screens: [{ image: "screen-1.png" }],
	},
	{
		slug: "mining-fatigue-guard",
		layout: "browser",
		title: "Mining Fatigue Guard · Control room",
		accent: "#22d3ee",
		tone: "dark",
		chrome: "dark",
		screens: [{ image: "screen-1.png" }],
	},
	{
		slug: "mining-haul-dispatch",
		layout: "browser",
		title: "Mining Haul Dispatch · Live dispatch",
		accent: "#c2410c",
		screens: [{ image: "screen-1.png" }],
	},
	{
		slug: "motor-insurance-claim-triage",
		layout: "browser",
		title: "Claim Triage · Workbench",
		accent: "#4338ca",
		screens: [{ html: "motor-insurance-claim-triage.html" }],
	},
	{
		slug: "payment-ledger-reconciliation",
		layout: "browser",
		title: "Ledger & Reconciliation · Workbench",
		accent: "#3f74b8",
		screens: [{ image: "screen-1.png" }],
	},
	{
		slug: "predictive-maintenance-asset-health",
		layout: "browser",
		title: "Asset Health Monitor · F-401A",
		accent: "#d92d20",
		screens: [{ image: "screen-2.png" }],
	},
	{
		slug: "retail-cctv-ai",
		layout: "browser",
		title: "Store & Workforce Vision · Event detail",
		accent: "#2a78d6",
		screens: [{ html: "retail-cctv-ai.html" }],
	},
	{
		slug: "rock-coal-field-scanner",
		layout: "phones",
		accent: "#b8860b",
		screens: [
			{ image: "screen-2.png" },
			{ image: "screen-1.png" },
			{ image: "screen-3.png" },
		],
	},
	{
		slug: "rukisa-wedding-photo-sharing",
		layout: "browser",
		title: "Rukisa · Couple dashboard",
		accent: "#58695b",
		screens: [{ html: "rukisa-wedding-photo-sharing.html" }],
	},
	{
		slug: "spatial-digital-twin",
		layout: "browser",
		title: "Spatial Twin · Layout editor",
		accent: "#f2602f",
		screens: [{ html: "spatial-digital-twin.html" }],
	},
	{
		slug: "text-to-sql-analytics-copilot",
		layout: "browser",
		title: "Text-to-SQL Copilot · Workspace",
		accent: "#4338ca",
		screens: [{ image: "screen-1.png" }],
	},
	{
		slug: "trayek-intercity-bus-booking",
		layout: "phones",
		accent: "#f28f3b",
		screens: [
			{ image: "screen-2.png" },
			{ image: "screen-1.png" },
			{ image: "screen-3.png" },
		],
	},
	{
		slug: "weaveward-company-website",
		layout: "browser",
		title: "weaveward.com",
		accent: "#0066fb",
		screens: [{ image: "website-screenshot.png" }],
	},
];
