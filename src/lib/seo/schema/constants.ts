export type TSchemaNode = Record<string, unknown>;

export const SCHEMA_CONTEXT = "https://schema.org";

export const SCHEMA_TYPE = {
	ORGANIZATION: "Organization",
	WEBSITE: "WebSite",
	WEB_PAGE: "WebPage",
	ABOUT_PAGE: "AboutPage",
	CONTACT_PAGE: "ContactPage",
	COLLECTION_PAGE: "CollectionPage",
	FAQ_PAGE: "FAQPage",
	QUESTION: "Question",
	ANSWER: "Answer",
	ITEM_LIST: "ItemList",
	LIST_ITEM: "ListItem",
	BREADCRUMB_LIST: "BreadcrumbList",
	SERVICE: "Service",
	COUNTRY: "Country",
	CONTACT_POINT: "ContactPoint",
	IMAGE_OBJECT: "ImageObject",
	CREATIVE_WORK: "CreativeWork",
	SOFTWARE_APPLICATION: "SoftwareApplication",
	BLOG_POSTING: "BlogPosting",
	THING: "Thing",
	PRODUCT: "Product",
	OFFER: "Offer",
} as const;

export type TWebPageType =
	| typeof SCHEMA_TYPE.WEB_PAGE
	| typeof SCHEMA_TYPE.ABOUT_PAGE
	| typeof SCHEMA_TYPE.CONTACT_PAGE
	| typeof SCHEMA_TYPE.COLLECTION_PAGE;

export const SCHEMA_FRAGMENT = {
	ORGANIZATION: "#organization",
	WEBSITE: "#website",
	LOGO: "#logo",
	WEB_PAGE: "#webpage",
	BREADCRUMB: "#breadcrumb",
	ITEM_LIST: "#itemlist",
	SERVICE: "#service",
	FAQ: "#faq",
	ARTICLE: "#article",
	CREATIVE_WORK: "#creativework",
	SOFTWARE: "#software",
	PRODUCT: "#product",
} as const;

export const SCHEMA_ITEM_AVAILABILITY = {
	IN_STOCK: "https://schema.org/InStock",
} as const;

export const SCHEMA_PRICE_CURRENCY = {
	IDR: "IDR",
} as const;

export const AREA_SERVED = "Indonesia";

export const APPLICATION_CATEGORY = "BusinessApplication";

export const LOGO_SIZE = 512;

export const KEYWORD_SEPARATOR = ", ";
