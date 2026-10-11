import type { Industry } from "./types";

export const industries: Industry[] = [
  {
    slug: "retail", name: "Retail", icon: "retail",
    headline: "Connect the shop floor to the bigger picture.",
    summary: "Connected retail applications, inventory systems, and analytics that bring customers, stores, and operations into a clearer shared view.",
    intro: "From a single store to a growing operation, better decisions start with connected information. We build tools around the way your customers shop and your teams work.",
    problems: [
      { title: "Stock is difficult to see across channels", body: "Separate store, warehouse, and online records make availability and replenishment harder to manage." },
      { title: "Customer journeys feel disconnected", body: "Loyalty, orders, and service requests sit in different systems without a consistent experience." },
      { title: "Store activity is hard to measure", body: "Transactions explain sales, but do not always show traffic, operational bottlenecks, or customer movement." },
    ],
    solutions: [
      { title: "Unified stock and operations", body: "Inventory workflows, purchasing, and store views that connect to the systems you already use.", service: "business-systems" },
      { title: "Customer and loyalty experiences", body: "Web and mobile journeys for repeat visits, ordering, account access, and membership.", service: "mobile-apps" },
      { title: "Retail performance dashboards", body: "Bring sales, stock, and operational indicators together around clearly defined metrics.", service: "data-analytics-dashboards" },
      { title: "Camera-based operational insights", body: "Pilot defined use cases such as people counting and queue monitoring with suitable camera feeds.", service: "computer-vision" },
    ],
    services: ["business-systems", "mobile-apps", "data-analytics-dashboards", "computer-vision"],
    articleTags: ["retail", "inventory", "ecommerce", "cctv"],
  },
  {
    slug: "logistics", name: "Logistics", icon: "logistics",
    headline: "Keep every moving part in view.",
    summary: "Software for connected logistics operations, from dispatch and field updates to warehouse visibility and useful delivery performance data.",
    intro: "Logistics depends on timely handoffs. We help connect the people, locations, and systems behind each movement so your team can act on a shared operational picture.",
    problems: [
      { title: "Delivery progress arrives through messages", body: "Dispatch teams spend time chasing status updates instead of handling exceptions." },
      { title: "Planning is split across tools", body: "Orders, vehicles, drivers, and locations need to be considered together when making dispatch decisions." },
      { title: "Operational reporting takes too long", body: "Fragmented delivery and warehouse records make it difficult to understand service performance." },
    ],
    solutions: [
      { title: "Dispatch and fleet workflows", body: "Manage assignments, delivery stages, and operational exceptions in a connected application.", service: "business-systems" },
      { title: "Field team applications", body: "Give drivers and warehouse teams task views, proof capture, and status reporting on mobile.", service: "mobile-apps" },
      { title: "Planning and optimization tools", body: "Evaluate constraints and decision support for routing, demand, and resource allocation.", service: "ai-solutions" },
      { title: "Delivery performance dashboards", body: "Track agreed service measures and identify recurring delays with a consistent reporting layer.", service: "data-analytics-dashboards" },
    ],
    services: ["business-systems", "mobile-apps", "ai-solutions", "data-analytics-dashboards"],
    articleTags: ["logistics", "warehouse", "fleet", "delivery"],
  },
  {
    slug: "insurance", name: "Insurance", icon: "insurance",
    headline: "Make complex workflows easier to navigate.",
    summary: "Digital insurance workflows that connect documents, visual evidence, and operational data while keeping important decisions with your team.",
    intro: "Insurance operations involve detail, evidence, and accountability. We build tools that help people find the right information and move a case through a clear, reviewable process.",
    problems: [
      { title: "Evidence is spread across channels", body: "Images, documents, and messages need to be collected and connected to the correct case." },
      { title: "Manual review consumes attention", body: "Repetitive extraction and preliminary review can leave less time for the decisions that need expertise." },
      { title: "The process is hard to follow", body: "Unclear handoffs and incomplete status information make case progress difficult to manage." },
    ],
    solutions: [
      { title: "Claims and case management", body: "Structured intake, evidence access, and status workflows with permissions and auditability.", service: "business-systems" },
      { title: "Document intelligence", body: "Extract and organize relevant information with validation and human review where needed.", service: "ai-solutions" },
      { title: "Visual assessment assistance", body: "Explore image-based triage and evidence review with representative evaluation data.", service: "computer-vision" },
      { title: "Operational oversight", body: "Make workloads, process stages, and agreed service indicators visible to the right teams.", service: "data-analytics-dashboards" },
    ],
    services: ["business-systems", "ai-solutions", "computer-vision", "data-analytics-dashboards"],
    articleTags: ["insurance", "claims", "damage assessment", "document ai"],
  },
  {
    slug: "manufacturing", name: "Manufacturing", icon: "manufacturing",
    headline: "Bring production and information into sync.",
    summary: "Connected production systems, inspection tools, and operational dashboards that make information easier to capture, review, and act on.",
    intro: "The factory floor and the planning desk need the same picture. We build software that connects operational records, visual signals, and decisions across your production workflow.",
    problems: [
      { title: "Production records lag behind the floor", body: "Paper logs and delayed entry make it harder to spot issues while they are happening." },
      { title: "Inspection depends on repetitive review", body: "Visual checks can benefit from consistent capture and tools that direct attention to possible defects." },
      { title: "Planning depends on disconnected data", body: "Inventory, production, maintenance, and orders are difficult to coordinate without shared information." },
    ],
    solutions: [
      { title: "Production and inventory workflows", body: "Capture production stages, stock movement, and approvals in a shared operational system.", service: "business-systems" },
      { title: "Visual inspection pilots", body: "Evaluate image-based detection of defined defects under real production conditions.", service: "computer-vision" },
      { title: "Operational dashboards", body: "Bring production and quality indicators together with clear definitions and refresh expectations.", service: "data-analytics-dashboards" },
      { title: "Modernization planning", body: "Map system boundaries and prioritize a practical sequence of improvements and integrations.", service: "it-consulting" },
    ],
    services: ["business-systems", "computer-vision", "data-analytics-dashboards", "it-consulting"],
    articleTags: ["manufacturing", "quality control", "inspection", "digital twin"],
  },
  {
    slug: "healthcare", name: "Healthcare", icon: "healthcare",
    headline: "Thoughtful software for the work around care.",
    summary: "Applications and operational systems for healthcare administration, designed around appointment flows, team coordination, and careful data handling.",
    intro: "Good administrative tools help teams focus on people. We work on the operational side of healthcare, connecting appointments, records, and workflows with clear access boundaries.",
    problems: [
      { title: "Appointment journeys involve too many steps", body: "Scheduling, confirmations, and rescheduling can create friction for patients and administrative teams." },
      { title: "Operational records are scattered", body: "Multiple tools make it difficult to coordinate requests, resources, and service status." },
      { title: "Sensitive information needs clear boundaries", body: "Access, retention, and integration responsibilities should be planned before systems are connected." },
    ],
    solutions: [
      { title: "Appointment and patient-facing portals", body: "Clear booking, confirmation, and administrative request journeys for agreed service workflows.", service: "web-apps" },
      { title: "Clinic administration tools", body: "Coordinate schedules, service queues, inventory, and internal requests in one operational view.", service: "business-systems" },
      { title: "Mobile access", body: "Build accessible mobile interfaces for appropriate administrative and communication tasks.", service: "mobile-apps" },
      { title: "System planning and integration", body: "Review requirements, sensitive data flows, and existing systems before deciding how to connect them.", service: "it-consulting" },
    ],
    services: ["web-apps", "business-systems", "mobile-apps", "it-consulting"],
    articleTags: ["healthcare", "clinic", "appointments", "booking"],
  },
  {
    slug: "food-beverage", name: "Food & beverage", icon: "food",
    headline: "A smoother flow, from order to operations.",
    summary: "Digital ordering, stock workflows, and performance dashboards that connect front-of-house experiences with the work behind every service.",
    intro: "A good service experience depends on what happens behind it. We connect customer ordering, kitchen handoffs, and operational information around the way your business serves people.",
    problems: [
      { title: "Orders move through disconnected channels", body: "Front-of-house, online orders, and kitchen updates need a consistent flow to avoid confusion." },
      { title: "Stock and purchasing need more visibility", body: "Manual records make it harder to follow ingredient movement and plan replenishment." },
      { title: "Outlet performance is difficult to compare", body: "Different reporting formats can hide useful patterns across products, times, and locations." },
    ],
    solutions: [
      { title: "Ordering and reservation experiences", body: "Web journeys for menus, QR ordering, reservations, and direct customer interactions.", service: "web-apps" },
      { title: "Kitchen and outlet workflows", body: "Connect order stages, operational tasks, and outlet management around clear handoffs.", service: "business-systems" },
      { title: "Customer membership tools", body: "Create mobile experiences for repeat ordering, membership, and customer account access.", service: "mobile-apps" },
      { title: "Sales and stock dashboards", body: "Bring agreed sales, product, and inventory indicators into a view your managers can use.", service: "data-analytics-dashboards" },
    ],
    services: ["web-apps", "business-systems", "mobile-apps", "data-analytics-dashboards"],
    articleTags: ["food", "restaurant", "pos", "ordering"],
  },
  {
    slug: "events", name: "Events", icon: "events",
    headline: "Bring the plan, the people, and the experience together.",
    summary: "Event applications and planning tools that help teams coordinate guests, explore concepts, and manage the detail behind an engaging experience.",
    intro: "Events bring many moving parts into one moment. We create tools that help your team plan clearly, communicate with guests, and turn an idea into a coordinated experience.",
    problems: [
      { title: "Planning details live in too many places", body: "Vendor coordination, guest records, and task updates need to stay aligned as plans change." },
      { title: "Guests need a clear digital journey", body: "Registration, information, and check-in should feel connected before and during the event." },
      { title: "Concepts are difficult to communicate", body: "Teams and clients need a useful way to explore a visual direction before committing to execution." },
    ],
    solutions: [
      { title: "Registration and event portals", body: "Connected guest registration, event information, and administrative workflows.", service: "web-apps" },
      { title: "Event team applications", body: "Mobile task access, attendee interactions, and operational updates where work happens.", service: "mobile-apps" },
      { title: "AI-assisted concept exploration", body: "Explore venue and decor directions through visual tools, with the output reviewed as a concept.", service: "ai-solutions" },
      { title: "Planning and coordination systems", body: "Bring schedules, vendors, resources, and responsibilities into a shared working view.", service: "business-systems" },
    ],
    services: ["web-apps", "mobile-apps", "ai-solutions", "business-systems"],
    articleTags: ["events", "venue", "decor", "visualization"],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
