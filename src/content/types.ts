export const SERVICE_SLUGS = [
  "web-apps",
  "mobile-apps",
  "business-systems",
  "ai-solutions",
  "data-analytics-dashboards",
  "computer-vision",
  "it-consulting",
  "dedicated-development-team",
] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const INDUSTRY_SLUGS = [
  "retail",
  "logistics",
  "insurance",
  "manufacturing",
  "healthcare",
  "food-beverage",
  "events",
] as const;
export type IndustrySlug = (typeof INDUSTRY_SLUGS)[number];

export type IconName =
  | "web"
  | "mobile"
  | "systems"
  | "ai"
  | "dashboard"
  | "vision"
  | "consulting"
  | "team"
  | "retail"
  | "logistics"
  | "insurance"
  | "manufacturing"
  | "healthcare"
  | "food"
  | "events";

export type TitledText = { title: string; body: string };
export type Faq = { question: string; answer: string };

export type Service = {
  slug: ServiceSlug;
  /** Short name used in navigation and cards, e.g. "Web apps". */
  name: string;
  /** H1 of the service page. */
  headline: string;
  /** 120 to 160 characters; card text and meta description. */
  summary: string;
  /** Hero paragraph under the H1. */
  intro: string;
  /** The problems buyers bring to us (3 to 5). */
  problems: TitledText[];
  /** What we build (4 to 6 concrete deliverables). */
  deliverables: TitledText[];
  /** Technology we use, grouped. */
  stack: { group: string; items: string[] }[];
  /** Real buyer questions for this service (4 to 6). */
  faqs: Faq[];
  industries: IndustrySlug[];
  icon: IconName;
};

export type Industry = {
  slug: IndustrySlug;
  name: string;
  headline: string;
  /** 120 to 160 characters; card text and meta description. */
  summary: string;
  intro: string;
  problems: TitledText[];
  solutions: (TitledText & { service: ServiceSlug })[];
  services: ServiceSlug[];
  /** Blog tags whose articles are relevant to this industry. */
  articleTags: string[];
  icon: IconName;
};

export type ProcessStep = {
  title: string;
  body: string;
  /** What the client receives at the end of the step. */
  outcome: string;
};

export type CaseStudyStatus = "Production" | "Pilot" | "Prototype" | "Research";

export type CaseStudy = {
  slug: string;
  title: string;
  project: string;
  summary: string;
  client: string;
  industry: string;
  industrySlug?: IndustrySlug;
  services: ServiceSlug[];
  year: number;
  status: CaseStudyStatus;
  stack: string[];
  cover?: string;
  coverAlt?: string;
  coverCaption?: string;
  sharingImage?: string;
  gallery: { src: string; alt: string; caption?: string }[];
  results: { value: string; label: string }[];
  featured: boolean;
  order: number;
  /** Rendered, sanitised HTML of the Markdown body. */
  html: string;
  toc: { id: string; text: string }[];
};
