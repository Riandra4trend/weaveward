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
		slug: "arang-dining-restaurant-website",
		layout: "devices",
		title: "Arang Dining Room · Senopati",
		accent: "#e2683c",
		tone: "dark",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "armada-logistics-freight-website",
		layout: "devices",
		title: "Armada Logistics · Freight",
		accent: "#ff6a13",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "arunika-residences-property-website",
		layout: "devices",
		title: "Arunika Residences · BSD City",
		accent: "#b08d57",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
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
		slug: "inapura-hotel-booking-platform",
		layout: "devices",
		title: "Inapura · Hotels in Indonesia",
		accent: "#0b4f6c",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "it-skill-meter-ai-interview-practice",
		layout: "browser",
		title: "IT Skill Meter · Hasil interview",
		accent: "#e6545f",
		screens: [{ html: "it-skill-meter-ai-interview-practice.html" }],
	},
	{
		slug: "jelajah-trips-tours-marketplace",
		layout: "devices",
		title: "Jelajah Trips · Tours and activities",
		accent: "#f26b1d",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "kala-sparkling-3d-product-story",
		layout: "devices",
		title: "Kala Sparkling · Botanical soda",
		accent: "#f6c333",
		tone: "dark",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "kasira-pos-erp",
		layout: "devices",
		title: "Kasira POS · Register",
		accent: "#059669",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "kirana-atelier-batik-fashion-store",
		layout: "devices",
		title: "Kirana Atelier · Batik ready-to-wear",
		accent: "#26345c",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "last-mile-delivery-fleet-optimization",
		layout: "browser",
		title: "Logistics Intelligent · Control tower",
		accent: "#2563eb",
		screens: [{ html: "last-mile-delivery-fleet-optimization.html" }],
	},
	{
		slug: "lentera-academy-course-website",
		layout: "devices",
		title: "Lentera Academy · Courses",
		accent: "#3730a3",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "lereng-coffee-roasters-online-store",
		layout: "devices",
		title: "Lereng Coffee Roasters · Shop",
		accent: "#c2552d",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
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
		slug: "niaga-sales-erp",
		layout: "devices",
		title: "Niaga Sales ERP · Dashboard",
		accent: "#1e3a8a",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "nyala-electronics-store",
		layout: "devices",
		title: "Nyala · Electronics",
		accent: "#3ddcff",
		tone: "dark",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "payment-ledger-reconciliation",
		layout: "browser",
		title: "Ledger & Reconciliation · Workbench",
		accent: "#3f74b8",
		screens: [{ image: "screen-1.png" }],
	},
	{
		slug: "petik-fresh-online-grocery",
		layout: "devices",
		title: "Petik Fresh Market · Groceries",
		accent: "#1f8a4c",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "predictive-maintenance-asset-health",
		layout: "browser",
		title: "Asset Health Monitor · F-401A",
		accent: "#d92d20",
		screens: [{ image: "screen-2.png" }],
	},
	{
		slug: "rekah-dental-clinic-website",
		layout: "devices",
		title: "Rekah Dental · Kemang and Dago",
		accent: "#0e7c74",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
	},
	{
		slug: "relasi-crm-sales-pipeline",
		layout: "devices",
		title: "Relasi CRM · Pipeline",
		accent: "#4f46e5",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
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
		slug: "ruang-living-3d-furniture-store",
		layout: "devices",
		title: "Ruang Living · Furniture in 3D",
		accent: "#c66b4a",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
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
		slug: "seri-skin-skincare-store",
		layout: "devices",
		title: "Seri Skin · Clean skincare",
		accent: "#9cb59a",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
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
		slug: "threadform-3d-tshirt-configurator",
		layout: "devices",
		title: "Threadform · Design your tee",
		accent: "#ff4f1f",
		screens: [
			{ image: "cover-laptop.webp" },
			{ image: "cover-tablet.webp" },
			{ image: "cover-mobile.webp" },
		],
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
