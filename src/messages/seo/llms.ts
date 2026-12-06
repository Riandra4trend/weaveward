export const SEO_LLMS_MESSAGE = {
	TITLE: "llms.txt",
	OVERVIEW:
		"Weaveward is an IT services company that designs and builds software and AI for businesses in Indonesia: web apps, websites, mobile apps, business systems, AI solutions, data analytics dashboards, computer vision and IT consulting, plus dedicated development teams for ongoing monthly delivery.",
	MARKDOWN_NOTE:
		"Every page listed here has a Markdown version at its address plus .md (the home page is /index.md), and the HTML pages return that version to requests that accept text/markdown.",
	CONTACT_LEAD: "Contact:",
	CONTACT_CHANNEL: (email: string, label: string): string =>
		`${email} (${label})`,
	SECTION_COMPANY: "Company",
	SECTION_SERVICES: "Services",
	SECTION_INDUSTRIES: "Industries",
	SECTION_CASE_STUDIES: "Case studies",
	SECTION_TECHNOLOGY: "Technology",
	SECTION_ARTICLES: "Articles",
	SECTION_RESOURCES: "Machine-readable resources",
	SECTION_OPTIONAL: "Optional",
	TECHNOLOGY_LABEL: "Technology we use",
	LLMS_FULL_LABEL: "llms-full.txt",
	LLMS_FULL_NOTE:
		"The company overview, every service, industry and project study, and every repository article in one Markdown file",
	SITEMAP_LABEL: "XML sitemap",
	SITEMAP_NOTE: "Every public page with its last modified date and images",
	RSS_LABEL: "RSS feed",
	RSS_NOTE: "Every article with its title, link, summary and publication date",
	JSON_FEED_LABEL: "JSON Feed",
	JSON_FEED_NOTE: "The 50 newest articles with their full HTML content",
} as const;
