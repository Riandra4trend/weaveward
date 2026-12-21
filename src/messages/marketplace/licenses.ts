export const MARKETPLACE_LICENSES_MESSAGE = {
	META_TITLE: "Marketplace licenses",
	META_DESCRIPTION:
		"How Weaveward Marketplace licenses work: every purchase includes one license tier, and the tier multiplies the base price of the Figma design, source code or bundle.",
	SHARE_TITLE: "Weaveward Marketplace licenses",
	BREADCRUMB: "Licenses",
	EYEBROW: "Marketplace licenses",
	TITLE: "One license tier with every purchase",
	INTRO:
		"Each product you buy from the marketplace comes with one license tier. The tier sets how you may use the files, and it multiplies the base price of the Figma design, source code or bundle you choose.",
	CATALOG_LINK: "Browse the catalog",
	TIERS_LABEL: "License tiers",
	MULTIPLIER: (factor: string): string => `${factor}x the base price`,
	MULTIPLIER_SHORT: (factor: string): string => `${factor}x`,
	TERMS_HEADING: "Terms",
	COMPARE_EYEBROW: "Compare",
	COMPARE_TITLE: "Tiers side by side",
	COMPARE_CAPTION:
		"License tiers with their price multiplier and example prices",
	COMPARE_EXAMPLE_NOTE: (designBase: string, bundleBase: string): string =>
		`Example prices only. They apply each multiplier to the default website prices of ${designBase} for a Figma design and ${bundleBase} for a design and source bundle. Every product shows its own price.`,
	COLUMN_TIER: "Tier",
	COLUMN_MULTIPLIER: "Multiplier",
	COLUMN_EXAMPLE: (option: string): string => `Example: ${option}`,
	GUIDANCE_EYEBROW: "Choosing",
	GUIDANCE_TITLE: "Which tier fits",
	GUIDANCE_NOTE:
		"A short guide to help you choose. The terms on each tier decide what is allowed, so read them before you buy.",
	GUIDANCE_PERSONAL:
		"You are building something for yourself that will not be sold or earn revenue",
	GUIDANCE_COMMERCIAL:
		"You are building one product for your own business or for one client",
	GUIDANCE_EXTENDED:
		"You are building one product that is itself sold to its end users",
	GUIDANCE_AGENCY: "You are building products for several of your own clients",
	GUIDANCE_READ: (tier: string): string => `Read the ${tier} terms`,
	EMPTY_TITLE: "License tiers are not available right now",
	EMPTY_BODY:
		"No license tier is open for purchase at the moment. Please check back soon.",
} as const;
