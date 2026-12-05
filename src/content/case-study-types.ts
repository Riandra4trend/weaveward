import { D } from "@mobily/ts-belt";

export const STACK_LAYER = {
	FRONTEND: "frontend",
	BACKEND: "backend",
	DATA: "data",
	AI: "ai",
	INFRASTRUCTURE: "infrastructure",
} as const;

export type TStackLayer = (typeof STACK_LAYER)[keyof typeof STACK_LAYER];

export const STACK_LAYERS: readonly TStackLayer[] = D.values(STACK_LAYER);

export type TStackLayers = Partial<Record<TStackLayer, string[]>>;

export type TDesignSwatch = { name: string; hex: string; role?: string };

export const PORTFOLIO_GROUP = {
	ECOMMERCE: "e-commerce",
	TRAVEL_BOOKING: "travel-booking",
	BUSINESS_WEBSITES: "business-websites",
	THREE_D_EXPERIENCES: "3d-experiences",
	BUSINESS_SYSTEMS: "business-systems",
} as const;

export type TPortfolioGroup =
	(typeof PORTFOLIO_GROUP)[keyof typeof PORTFOLIO_GROUP];

export const PORTFOLIO_GROUPS: readonly TPortfolioGroup[] =
	D.values(PORTFOLIO_GROUP);

export const DEVICE = {
	LAPTOP: "laptop",
	TABLET: "tablet",
	MOBILE: "mobile",
} as const;

export type TDevice = (typeof DEVICE)[keyof typeof DEVICE];

export const DEVICES: readonly TDevice[] = D.values(DEVICE);

export type TDeviceCapture = { src: string; width: number; height: number };

export type TPageDesign = {
	page: string;
	path: string;
	summary: string;
	jsonLd: string[];
} & Record<TDevice, TDeviceCapture>;

export type TDiscoveryLinks = {
	llmsTxt?: string;
	llmsFullTxt?: string;
	sitemap?: string;
	robots?: string;
};

export type TCaseStudyShowcase = {
	liveUrl?: string;
	sourceUrl?: string;
	pageDesigns?: TPageDesign[];
	discovery?: TDiscoveryLinks;
	portfolioGroup?: TPortfolioGroup;
};
